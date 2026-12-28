/** Reads a JSON request body, refusing one bigger than `max` bytes before it is parsed. Throws on oversize or bad JSON. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- callers validate the shape, as they did with req.json()
export async function readJson(req: Request, max = 64 * 1024): Promise<any> {
  if (Number(req.headers.get("content-length") ?? 0) > max) throw new Error("body too large");
  const text = await req.text();
  if (text.length > max) throw new Error("body too large");
  return JSON.parse(text);
}

/**
 * The address of the person making the request. `x-forwarded-for` lists every hop and a client can put anything at its
 * start, so take the entry the nearest trusted proxy added: TRUSTED_PROXY_HOPS from the end (default 1: one proxy, such as nginx).
 */
export function clientIp(h: Headers): string {
  const hops = Math.max(1, Number(process.env.TRUSTED_PROXY_HOPS ?? 1) || 1);
  const parts = (h.get("x-forwarded-for") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  return parts[Math.max(0, parts.length - hops)] ?? h.get("x-real-ip") ?? "";
}

/** True when the request carries `Authorization: Bearer <CRON_SECRET>`. With no CRON_SECRET set, nothing is accepted. */
export function cronAuthorized(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret || secret.length < 16) return false;
  const got = req.headers.get("authorization") ?? "";
  const want = `Bearer ${secret}`;
  if (got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < want.length; i++) diff |= got.charCodeAt(i) ^ want.charCodeAt(i);
  return diff === 0;
}
