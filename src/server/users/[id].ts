export default async function handler(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const id = url.pathname.split("/").filter(Boolean).pop() ?? "unknown";
  return Response.json({
    ok: true,
    id,
    path: url.pathname,
    receivedAt: new Date().toISOString(),
  });
}
