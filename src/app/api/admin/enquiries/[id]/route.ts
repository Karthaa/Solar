import { getCloudflareContext } from "@opennextjs/cloudflare";
import { sameOrigin } from "@/lib/origin";
import { verifyAdmin } from "@/lib/access";

const STATUSES = new Set(["new", "contacted", "closed", "spam"]);

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { env } = await getCloudflareContext({ async: true });
  const auth = await verifyAdmin(request.headers, env);
  if (!auth.ok) return new Response(auth.reason, { status: 401 });
  if (!sameOrigin(request)) return new Response("Not allowed", { status: 403 });

  const id = Number((await params).id);
  const form = await request.formData();
  const status = String(form.get("status") ?? "");
  if (!Number.isInteger(id) || !STATUSES.has(status)) return new Response("Invalid request", { status: 400 });
  await env.DB.prepare("UPDATE enquiries SET status = ? WHERE id = ?").bind(status, id).run();
  return Response.redirect(new URL(request.headers.get("referer") || "/admin", request.url), 303);
}
