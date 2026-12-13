async function boundedBody(request: Request, limit: number) {
  const reader = request.body?.getReader();
  if (!reader) return '';
  const decoder = new TextDecoder();
  let bytes = 0;
  let payload = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return payload + decoder.decode();
      bytes += value.byteLength;
      if (bytes > limit) {
        await reader.cancel();
        return null;
      }
      payload += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function forwardPublicSubmission(request: Request, endpoint: string, limit: number) {
  const backend = process.env.JOYAFLEET_BACKEND_URL;
  if (!backend) return Response.json({ error: 'Service unavailable' }, { status: 503 });

  let payload: string | null;
  try {
    payload = await boundedBody(request, limit);
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 });
  }
  if (payload === null) return Response.json({ error: 'Request too large' }, { status: 413 });

  try {
    const result = await fetch(new URL(endpoint, backend), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      signal: AbortSignal.timeout(8000),
    });
    if (result.ok) return Response.json(await result.json(), { status: 201 });
    if (result.status === 400) return Response.json({ error: 'Invalid request' }, { status: 400 });
  } catch {
    return Response.json({ error: 'Service unavailable' }, { status: 503 });
  }
  return Response.json({ error: 'Service unavailable' }, { status: 503 });
}
