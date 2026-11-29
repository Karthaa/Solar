import { getCloudflareContext } from "@opennextjs/cloudflare";
import { verifyAdmin } from "@/lib/access";

const COLS = ["id", "created_at", "name", "phone", "district", "customer_type", "interest", "consumption", "message", "source_page", "channel", "status"] as const;

function csvCell(v: unknown) {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // stop spreadsheet formula injection
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(request: Request) {
  const { env } = await getCloudflareContext({ async: true });
  const auth = await verifyAdmin(request.headers, env);
  if (!auth.ok) return new Response(auth.reason, { status: 401 });
  const { results } = await env.DB.prepare(`SELECT ${COLS.join(", ")} FROM enquiries ORDER BY created_at DESC`).all<Record<string, unknown>>();
  const csv = [COLS.join(","), ...results.map((r) => COLS.map((c) => csvCell(r[c])).join(","))].join("\r\n");
  return new Response(`﻿${csv}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="greenline-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
