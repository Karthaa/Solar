import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { verifyAdmin } from "@/lib/access";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Row = {
  id: number;
  created_at: string;
  name: string;
  phone: string;
  district: string;
  customer_type: string;
  interest: string;
  consumption: string | null;
  message: string | null;
  source_page: string | null;
  channel: string;
  status: string;
  admin_note: string | null;
};

const STATUSES = ["new", "contacted", "closed", "spam"] as const;

type Props = { searchParams: Promise<{ status?: string }> };

export default async function AdminPage({ searchParams }: Props) {
  const { env } = await getCloudflareContext({ async: true });
  const auth = await verifyAdmin(await headers(), env);
  if (!auth.ok) {
    return (
      <section className="container-x max-w-2xl py-24">
        <h1 className="text-4xl text-forest">Admin</h1>
        <p className="mt-4 text-lg text-charcoal/80">{auth.reason}</p>
      </section>
    );
  }

  const { status } = await searchParams;
  const filter = STATUSES.includes(status as (typeof STATUSES)[number]) ? status : undefined;
  const { results } = filter
    ? await env.DB.prepare("SELECT * FROM enquiries WHERE status = ? ORDER BY created_at DESC LIMIT 500").bind(filter).all<Row>()
    : await env.DB.prepare("SELECT * FROM enquiries WHERE status != 'spam' ORDER BY created_at DESC LIMIT 500").all<Row>();
  const counts = await env.DB.prepare("SELECT status, COUNT(*) AS n FROM enquiries GROUP BY status").all<{ status: string; n: number }>();
  const count = (s: string) => counts.results.find((c) => c.status === s)?.n ?? 0;

  return (
    <section className="container-x py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Greenline admin · {auth.email}</p>
          <h1 className="mt-2 text-4xl text-forest">Enquiries</h1>
        </div>
        <a href="/api/admin/enquiries/export" className="btn-outline !py-2.5">Download CSV</a>
      </div>
      <nav aria-label="Filter by status" className="mt-8 flex flex-wrap gap-2">
        <Link href="/admin" className={`rounded-full border px-4 py-1.5 text-sm ${!filter ? "border-forest bg-forest text-paper" : "border-line"}`}>
          All open
        </Link>
        {STATUSES.map((s) => (
          <Link key={s} href={`/admin?status=${s}`} className={`rounded-full border px-4 py-1.5 text-sm capitalize ${filter === s ? "border-forest bg-forest text-paper" : "border-line"}`}>
            {s} ({count(s)})
          </Link>
        ))}
      </nav>

      {results.length === 0 ? (
        <p className="mt-12 text-charcoal/70">No enquiries here yet.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {results.map((r) => (
            <li key={r.id} className="rounded-2xl border border-line bg-white p-5 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate">
                    #{r.id} · {new Date(r.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} ·{" "}
                    {r.channel === "callback" ? "Asked for a call back" : "Sent via WhatsApp"}
                  </p>
                  <h2 className="mt-1 font-sans text-xl font-semibold text-forest">{r.name}</h2>
                  <p className="mt-1">
                    <a href={`tel:+91${r.phone}`} className="font-semibold underline underline-offset-4">+91 {r.phone}</a> ·{" "}
                    <a href={`https://wa.me/91${r.phone}`} target="_blank" rel="noopener noreferrer" className="text-leaf underline underline-offset-4">WhatsApp</a>
                  </p>
                </div>
                <form action={`/api/admin/enquiries/${r.id}`} method="post" className="flex items-center gap-2">
                  <label className="sr-only" htmlFor={`status-${r.id}`}>Status</label>
                  <select id={`status-${r.id}`} name="status" defaultValue={r.status} className="rounded-lg border border-line bg-paper px-3 py-2 text-sm capitalize">
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <button className="btn-primary !px-4 !py-2 text-sm">Save</button>
                </form>
              </div>
              <dl className="mt-4 grid gap-x-6 gap-y-2 text-[0.95rem] sm:grid-cols-2 lg:grid-cols-4">
                <div><dt className="text-xs uppercase tracking-wider text-slate">District</dt><dd>{r.district}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-slate">For</dt><dd>{r.customer_type}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-slate">Interested in</dt><dd>{r.interest}</dd></div>
                <div><dt className="text-xs uppercase tracking-wider text-slate">Electricity use</dt><dd>{r.consumption || "–"}</dd></div>
              </dl>
              {r.message && <p className="mt-4 whitespace-pre-wrap rounded-xl bg-stone/60 p-4 text-[0.95rem]">{r.message}</p>}
              {r.source_page && <p className="mt-3 text-xs text-slate">From page: {r.source_page}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
