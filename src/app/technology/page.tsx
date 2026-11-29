import type { Metadata } from "next";
import Link from "next/link";
import { Diagram } from "@/components/Diagram";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { ArrowRight } from "@/components/Icons";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { publishedTechnologies } from "@/content/technologies";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Solar technology: on-grid, off-grid, hybrid and battery storage",
  description:
    "How on-grid, off-grid and hybrid solar systems work, plus battery energy storage, solar inverters, panels, solar water heaters, lightning protection and solar lamps. Greenline Solar Plus, Kerala.",
  alternates: { canonical: "/technology" },
};

export default function TechnologyPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Technology", path: "/technology" }])} />
      <section className="border-b border-line">
        <div className="container-x py-16 md:py-24">
          <p className="eyebrow">Technology</p>
          <h1 className="mt-4 max-w-4xl text-[length:var(--text-display-xl)] leading-[1.02] text-forest">
            How solar works, and which system suits you.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-charcoal/75">
            Plain-language explanations of every technology we install: what it is, how it works, where it fits and what to expect.
          </p>
          <nav aria-label="Technologies" className="mt-10 flex flex-wrap gap-2">
            {publishedTechnologies.map((t) => (
              <a key={t.slug} href={`#${t.slug}`} className="rounded-full border border-line bg-white px-4 py-2 text-[0.9rem] font-medium text-forest hover:border-forest">
                {t.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {publishedTechnologies.map((t, i) => (
        <section key={t.slug} id={t.slug} className={`scroll-mt-20 border-b border-line ${i % 2 ? "bg-stone/50" : ""}`}>
          <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12 lg:items-center">
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-2 lg:col-start-8" : ""}`}>
              <p className="font-mono text-sm text-leaf">{String(i + 1).padStart(2, "0")} · {t.eyebrow}</p>
              <h2 className="mt-3 text-[length:var(--text-display-md)] leading-tight text-forest">{t.name}</h2>
              <p className="mt-4 text-lg leading-relaxed text-charcoal/75">{t.short}</p>
              <ul className="mt-6 space-y-2.5 text-[0.95rem]">
                {t.advantages.slice(0, 3).map((a) => (
                  <li key={a} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                    {a}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link href={`/technology/${t.slug}`} className="btn-primary !py-2.5">
                  Read more <ArrowRight />
                </Link>
                <WhatsAppButton variant="link" context={{ kind: "technology", slug: t.slug, name: t.name }} label={`Enquire about ${t.name} on WhatsApp`}>
                  Enquire on WhatsApp
                </WhatsAppButton>
              </div>
            </div>
            <div className={`rounded-3xl border border-line bg-white p-5 md:p-8 lg:col-span-6 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-7"}`}>
              <Diagram k={t.diagram} />
            </div>
          </div>
        </section>
      ))}

      <EnquiryCTA />
    </>
  );
}
