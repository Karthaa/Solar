import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { ArrowRight } from "@/components/Icons";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { solutions, suryaGhar } from "@/content/solutions";
import { getTechnology } from "@/content/technologies";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Solar solutions for homes, businesses and farms in Kerala",
  description:
    "Practical solar solutions for Kerala homes, shops, offices, institutions, farms and remote sites: on-grid, off-grid, hybrid, battery storage and solar water heating.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }])} />
      <section className="border-b border-line">
        <div className="container-x py-16 md:py-24">
          <p className="eyebrow">Solutions</p>
          <h1 className="mt-4 max-w-4xl text-[length:var(--text-display-xl)] leading-[1.02] text-forest">Start with the problem, then choose the system.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/75">
            High bills, frequent power cuts or no grid at all: each needs a different answer. Here is how we approach each type of site.
          </p>
        </div>
      </section>

      {solutions.map((s, i) => (
        <section key={s.slug} id={s.slug} className={`scroll-mt-20 border-b border-line ${i % 2 ? "bg-stone/50" : ""}`}>
          <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">{s.audience}</p>
              <h2 className="mt-3 text-[length:var(--text-display-md)] leading-tight text-forest">{s.title}</h2>
              <div className="mt-6 rounded-2xl border-l-4 border-sun bg-white p-5">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate">The problem</p>
                <p className="mt-2 leading-relaxed">{s.problem}</p>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate">Our approach</p>
              <ol className="mt-4 space-y-4">
                {s.approach.map((a, n) => (
                  <li key={a} className="flex gap-4 text-[1.02rem] leading-relaxed">
                    <span className="font-mono text-sm text-leaf">{String(n + 1).padStart(2, "0")}</span>
                    {a}
                  </li>
                ))}
              </ol>
              <ul className="mt-8 flex flex-wrap gap-2">
                {s.technologies.map((slug) => {
                  const t = getTechnology(slug);
                  return t ? (
                    <li key={slug}>
                      <Link href={`/technology/${slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-[0.88rem] font-medium text-forest hover:border-forest">
                        {t.name} <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
              <WhatsAppButton context={{ kind: "consultation" }} className="mt-8" label={`Get a free consultation for ${s.audience.toLowerCase()} on WhatsApp`}>
                Get a Free Consultation
              </WhatsAppButton>
            </div>
          </div>
        </section>
      ))}

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-10 rounded-3xl border border-line bg-white p-7 md:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Government support for homes</p>
            <h2 className="mt-3 text-[length:var(--text-display-md)] leading-tight text-forest">PM Surya Ghar: Muft Bijli Yojana</h2>
            <p className="mt-4 leading-relaxed text-charcoal/80">
              The central government&apos;s rooftop solar scheme offers a subsidy to households installing grid-connected rooftop solar. Rates
              and eligibility are set by the scheme and can change, so always check the official portal.
            </p>
            <a href={suryaGhar.url} target="_blank" rel="noopener noreferrer" className="link-arrow mt-6">
              Official portal: pmsuryaghar.gov.in <ArrowRight />
            </a>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <table className="w-full text-left">
              <caption className="pb-3 text-left text-[0.85rem] text-slate">Central financial assistance for residential rooftop solar, as published by MNRE</caption>
              <thead>
                <tr className="border-b-2 border-forest text-[0.78rem] uppercase tracking-[0.12em] text-slate">
                  <th scope="col" className="py-3 pr-4 font-semibold">System size</th>
                  <th scope="col" className="py-3 font-semibold">Subsidy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {suryaGhar.rows.map((r) => (
                  <tr key={r.size}>
                    <td className="py-4 pr-4">{r.size}</td>
                    <td className="py-4 font-semibold text-forest">{r.subsidy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-[0.85rem] text-slate">
              Ask us about the scheme when you enquire. We will tell you what applies to your connection.
            </p>
          </div>
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
