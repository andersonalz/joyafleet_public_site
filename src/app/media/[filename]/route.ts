export async function GET(_request: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  if (!/^[a-f0-9-]{36}\.webp$/.test(filename)) return new Response(null, { status: 404 });
  const backend = process.env.JOYAFLEET_BACKEND_URL;
  if (!backend) return new Response(null, { status: 503 });

  try {
    const upstream = await fetch(new URL(`/media/${filename}`, backend), {
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    });
    if (!upstream.ok) return new Response(null, { status: upstream.status === 404 ? 404 : 503 });
    const headers = new Headers();
    for (const name of ['content-type', 'content-length', 'cache-control', 'x-content-type-options']) {
      const value = upstream.headers.get(name);
      if (value) headers.set(name, value);
    }
    return new Response(upstream.body, { headers });
  } catch {
    return new Response(null, { status: 503 });
  }
}
