import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Diagram } from "@/components/Diagram";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { ArrowRight, Check } from "@/components/Icons";
import { ProjectCard } from "@/components/ProjectCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { projectsForTechnology, sitePhotos } from "@/content/projects";
import { ProjectPhoto } from "@/components/ProjectPhoto";
import { getTechnology, publishedTechnologies } from "@/content/technologies";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return publishedTechnologies.map((t) => ({ slug: t.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getTechnology((await params).slug);
  if (!t) return {};
  return {
    title: `${t.name} in Kerala`,
    description: `${t.short} Installed by Greenline Solar Plus, Pudukkad, Thrissur, across Kerala.`,
    alternates: { canonical: `/technology/${t.slug}` },
  };
}

export default async function TechnologyDetail({ params }: Props) {
  const t = getTechnology((await params).slug);
  if (!t) notFound();
  const related = projectsForTechnology(t.slug);
  const others = publishedTechnologies.filter((x) => x.slug !== t.slug).slice(0, 4);
  const wa = { kind: "technology" as const, slug: t.slug, name: t.name };

  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Technology", path: "/technology" },
            { name: t.name, path: `/technology/${t.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: t.name,
            serviceType: t.name,
            description: t.short,
            provider: { "@id": "/#business" },
            areaServed: { "@type": "State", name: "Kerala" },
          },
        ]}
      />
      <section className="border-b border-line">
        <div className="container-x grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <nav aria-label="Breadcrumb" className="text-[0.85rem] text-slate">
              <Link href="/technology" className="hover:text-forest">Technology</Link> <span aria-hidden="true">/</span> {t.name}
            </nav>
            <p className="eyebrow mt-6">{t.eyebrow}</p>
            <h1 className="mt-3 text-[length:var(--text-display-lg)] leading-[1.04] text-forest">{t.name}</h1>
            <p className="mt-5 text-lg leading-relaxed text-charcoal/75">{t.short}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton context={wa} label={`Enquire about ${t.name} on WhatsApp`}>Enquire on WhatsApp</WhatsAppButton>
              <Link href={`/contact?interest=${encodeURIComponent(t.enquiryLabel)}#enquiry`} className="btn-outline">
                Request a call back
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-white p-5 md:p-8 lg:col-span-6">
            <Diagram k={t.diagram} />
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-[length:var(--text-display-md)] leading-tight text-forest">What it is</h2>
        </div>
        <div className="prose-body text-lg leading-relaxed text-charcoal/80 lg:col-span-7 lg:col-start-6">
          {t.whatItIs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {t.sitePhoto && (
        <section className="container-x pb-16 md:pb-24">
          <figure>
            <div className="relative overflow-hidden rounded-3xl bg-forest-deep">
              <ProjectPhoto photo={sitePhotos[t.sitePhoto]} fit="contain" sizes="(min-width: 1280px) 1184px, 100vw" />
              <span className="tag-real absolute left-4 top-4">Real photo</span>
            </div>
            <figcaption className="mt-4 text-[0.88rem] text-slate">{sitePhotos[t.sitePhoto].caption}</figcaption>
          </figure>
        </section>
      )}

      {t.howItWorks.length > 0 && (
        <section className="border-y border-line bg-stone/50">
          <div className="container-x py-16 md:py-24">
            <h2 className="text-[length:var(--text-display-md)] leading-tight text-forest">How it works</h2>
            <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl bg-line md:grid-cols-2 lg:grid-cols-4">
              {t.howItWorks.map((s, i) => (
                <li key={s.title} className="bg-paper p-7">
                  <span className="font-mono text-sm text-leaf">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 text-xl text-forest">{s.title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-charcoal/75">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="container-x grid gap-12 py-16 md:grid-cols-3 md:py-24">
        {[
          ["Applications", t.applications],
          ["Advantages", t.advantages],
          ["Who benefits", t.whoBenefits],
        ].map(([title, items]) => (
          <div key={title as string}>
            <h2 className="border-b-2 border-forest pb-3 text-2xl text-forest">{title as string}</h2>
            <ul className="mt-5 space-y-3">
              {(items as string[]).map((a) => (
                <li key={a} className="flex gap-3 text-[0.98rem] leading-relaxed">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {(t.goodToKnow?.length || t.equipment?.length) && (
        <section className="container-x grid gap-8 pb-16 md:pb-24 lg:grid-cols-2">
          {t.goodToKnow && (
            <div className="rounded-3xl bg-sprout/40 p-7 md:p-9">
              <h2 className="text-2xl text-forest">Good to know</h2>
              <div className="prose-body mt-4 text-[0.98rem] leading-relaxed text-charcoal/80">
                {t.goodToKnow.map((g) => (
                  <p key={g}>{g}</p>
                ))}
              </div>
            </div>
          )}
          {t.equipment && (
            <div className="rounded-3xl border border-line bg-white p-7 md:p-9">
              <h2 className="text-2xl text-forest">Equipment involved</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {t.equipment.map((e) => (
                  <li key={e} className="rounded-full border border-line px-3.5 py-1.5 text-[0.9rem]">{e}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-line bg-white">
          <div className="container-x py-16 md:py-24">
            <p className="eyebrow">Related Greenline installations</p>
            <h2 className="mt-3 text-[length:var(--text-display-md)] leading-tight text-forest">See it in our work</h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-line">
        <div className="container-x py-14">
          <h2 className="text-xl text-forest">Other technologies</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/technology/${o.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 hover:border-forest">
                  <span className="font-display text-lg text-forest">{o.name}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[0.88rem] font-semibold text-leaf">
                    Learn more <ArrowRight />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EnquiryCTA interest={t.enquiryLabel} context={wa} title={`Interested in ${t.name}?`} />
    </>
  );
}
