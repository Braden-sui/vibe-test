export default async function handler(req: Request): Promise<Response> {
  const payload = await req.json().catch(() => ({}));
  return Response.json({
    ok: true,
    receivedAt: new Date().toISOString(),
    payload,
  });
}
