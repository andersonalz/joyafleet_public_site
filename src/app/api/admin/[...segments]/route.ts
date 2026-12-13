import { NextResponse, type NextRequest } from 'next/server';

const SESSION_COOKIE = 'joyafleet_admin';
const ENDPOINTS: Record<string, RegExp> = {
  GET: /^(?:content(?:\/[0-9a-f-]{36}\/revisions)?|demo-requests|media)$/,
  POST: /^(?:sessions|content(?:\/[0-9a-f-]{36}\/(?:publish|restore))?|media)$/,
  PUT: /^content\/[0-9a-f-]{36}\/draft$/,
  PATCH: /^demo-requests\/[0-9a-f-]{36}$/,
  DELETE: /^(?:sessions\/current|content\/[0-9a-f-]{36}(?:\/publication)?)$/,
};

function failure(status: number) {
  return NextResponse.json({ error: status === 401 ? 'Authentication required' : 'Request failed' }, {
    status,
    headers: { 'Cache-Control': 'no-store' },
  });
}

async function handle(request: NextRequest, { params }: { params: Promise<{ segments: string[] }> }) {
  const { segments } = await params;
  const path = segments.join('/');
  const { method } = request;
  if (!ENDPOINTS[method]?.test(path)) return failure(404);
  if (method !== 'GET' && request.headers.get('x-joyafleet-admin') !== '1') return failure(403);

  const backend = process.env.JOYAFLEET_BACKEND_URL;
  if (!backend) return failure(503);
  const login = method === 'POST' && path === 'sessions';
  const logout = method === 'DELETE' && path === 'sessions/current';
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (!login && !token) return failure(401);

  const upstream = new URL(`/admin/${path}`, backend);
  if (path === 'content' && method === 'GET') {
    upstream.searchParams.set('locale', request.nextUrl.searchParams.get('locale') ?? 'en');
  }
  const headers = new Headers();
  if (!login && token) headers.set('Authorization', `Bearer ${token}`);
  const contentType = request.headers.get('content-type');
  const forwardsBody = ['POST', 'PUT', 'PATCH'].includes(method) && request.body;
  if (forwardsBody && contentType) headers.set('Content-Type', contentType);

  const cookie = {
    name: SESSION_COOKIE,
    httpOnly: true,
    sameSite: 'strict' as const,
    secure: request.nextUrl.protocol === 'https:' ||
      process.env.NEXT_PUBLIC_SITE_URL?.startsWith('https://') === true && process.env.NODE_ENV === 'production',
    path: '/api/admin',
  };
  try {
    const options: RequestInit & { duplex?: 'half' } = {
      method, headers, cache: 'no-store', signal: AbortSignal.timeout(path === 'media' ? 45_000 : 10_000),
    };
    if (forwardsBody) {
      options.body = request.body;
      options.duplex = 'half';
    }
    const result = await fetch(upstream, options);
    if (logout && (result.ok || result.status === 401)) {
      const response = NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
      response.cookies.set({ ...cookie, value: '', maxAge: 0 });
      return response;
    }
    if (!result.ok) return failure(result.status >= 500 ? 503 : result.status);
    if (login) {
      const session = await result.json() as { token: string; expiresAt: string };
      const response = NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } });
      response.cookies.set({ ...cookie, value: session.token, expires: new Date(session.expiresAt) });
      return response;
    }
    return new Response(result.body, {
      status: result.status,
      headers: { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' },
    });
  } catch {
    return failure(503);
  }
}

export { handle as GET, handle as POST, handle as PUT, handle as PATCH, handle as DELETE };
