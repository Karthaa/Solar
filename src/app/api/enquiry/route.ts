import { getCloudflareContext } from "@opennextjs/cloudflare";
import { sameOrigin } from "@/lib/origin";
import { hashIp, validateEnquiry, verifyTurnstile } from "@/lib/enquiry";

const MAX_PER_WINDOW = 5;
const WINDOW_MINUTES = 30;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const { env } = await getCloudflareContext({ async: true });

  // Same-origin only
  if (!sameOrigin(request)) return json({ error: "Not allowed." }, 403);

  let body: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > 10_000) return json({ error: "Request too large." }, 413);
    body = JSON.parse(text);
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true }, 201);

  const parsed = validateEnquiry(body);
  if (!parsed.ok) return json({ error: "Please check the highlighted fields.", fields: parsed.fields }, 422);

  const ip = request.headers.get("cf-connecting-ip");
  const token = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
  if (!token || !(await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, ip))) {
    return json({ error: "The security check failed. Please refresh the page and try again." }, 400);
  }

  const ipHash = ip ? await hashIp(ip, env.IP_HASH_SALT || "greenline") : null;
  if (ipHash) {
    const row = await env.DB.prepare(
      `SELECT COUNT(*) AS n FROM enquiries WHERE ip_hash = ? AND created_at > strftime('%Y-%m-%dT%H:%M:%fZ', 'now', ?)`,
    )
      .bind(ipHash, `-${WINDOW_MINUTES} minutes`)
      .first<{ n: number }>();
    if ((row?.n ?? 0) >= MAX_PER_WINDOW) return json({ error: "Too many enquiries from this connection. Please call or WhatsApp us." }, 429);
  }

  const v = parsed.value;
  try {
    await env.DB.prepare(
    `INSERT INTO enquiries (name, phone, district, customer_type, interest, consumption, message, source_page, channel, ip_hash)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  )
      .bind(v.name, v.phone, v.district, v.customerType, v.interest, v.consumption, v.message, v.sourcePage, v.channel, ipHash)
      .run();
  } catch (err) {
    console.error("enquiry insert failed", err);
    return json({ error: "We could not save your enquiry just now." }, 500);
  }

  return json({ ok: true }, 201);
}
