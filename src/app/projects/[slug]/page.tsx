import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { ArrowRight, Calendar, Camera, Check, Pin } from "@/components/Icons";
import { ProjectPhoto } from "@/components/ProjectPhoto";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { formatDate, getProject, largestPhotoUrl, placeLabel, projects, shortPlace } from "@/content/projects";
import { getTechnology } from "@/content/technologies";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const photo = p.photos[0];
  return {
    title: p.locality ? `${p.title}, ${p.locality}` : p.title,
    description: `${p.summary} A Greenline Solar Plus installation${p.locality ? ` in ${placeLabel(p)}` : ""}, Kerala.`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { images: [{ url: `/images/projects/${photo.dir}/${photo.fallback}.jpg`, alt: photo.alt }] },
  };
}

export default async function ProjectDetail({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const photo = p.photos[0];
  const techs = p.technologies.map(getTechnology).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const wa = { kind: "project" as const, title: p.title, locality: p.locality };
  const portrait = photo.height > photo.width;
  const others = projects.filter((x) => x.slug !== p.slug);
  const facts: [string, string][] = [
    ...(p.client ? ([["Client", p.client]] as [string, string][]) : []),
    ["Location", p.locality ? [p.address ?? p.locality, p.district && `${p.district} district`, `Kerala${p.pin ? ` ${p.pin}` : ""}`].filter(Boolean).join(", ") : "Details to be added"],
    ["Site photo date", formatDate(p.photoDate)],
    ["System type", p.systemType ?? "Details to be added"],
    ["Capacity", p.capacityKw ? `${p.capacityKw} kW` : "Details to be added"],
    ...(p.completedOn ? ([["Completed", formatDate(p.completedOn)]] as [string, string][]) : []),
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: p.title, path: `/projects/${p.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ImageObject",
            contentUrl: `${siteUrl}${largestPhotoUrl(photo)}`,
            caption: photo.caption,
            description: photo.alt,
            dateCreated: p.photoDate,
            ...(p.locality ? { contentLocation: { "@type": "Place", name: `${placeLabel(p)}, Kerala` } } : {}),
            creator: { "@id": `${siteUrl}/#business` },
          },
        ]}
      />
      <section className="container-x pt-10 md:pt-14">
        <nav aria-label="Breadcrumb" className="text-[0.85rem] text-slate">
          <Link href="/projects" className="hover:text-forest">Projects</Link> <span aria-hidden="true">/</span> {shortPlace(p)}
        </nav>
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="tag-real">Genuine Greenline installation</span>
            <h1 className="mt-4 text-[length:var(--text-display-lg)] leading-[1.04] text-forest">{p.title}</h1>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-slate">
              <span className="inline-flex items-center gap-1.5"><Pin /> {placeLabel(p)}</span>
              <span className="inline-flex items-center gap-1.5"><Calendar /> Photographed {formatDate(p.photoDate)}</span>
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <WhatsAppButton context={wa} label={`Enquire about this project on WhatsApp`}>Enquire on WhatsApp</WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="container-x mt-10">
        <figure>
          <div className={`overflow-hidden rounded-3xl bg-forest-deep ${portrait ? "mx-auto max-w-[760px]" : ""}`}>
            <ProjectPhoto photo={photo} fit="contain" priority sizes={portrait ? "(min-width: 800px) 760px, 100vw" : "(min-width: 1280px) 1184px, 100vw"} />
          </div>
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[0.88rem] text-slate">
            <span className="inline-flex items-center gap-2"><Camera className="h-4 w-4 text-leaf" /> {photo.caption}</span>
            <a href={largestPhotoUrl(photo)} target="_blank" rel="noopener" className="font-semibold text-forest underline underline-offset-4">
              View full size
            </a>
          </figcaption>
        </figure>
      </section>

      <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-[length:var(--text-display-md)] leading-tight text-forest">About this installation</h2>
          <div className="prose-body mt-6 text-lg leading-relaxed text-charcoal/80">
            {p.description.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </div>
          <h3 className="mt-10 text-xl text-forest">What the photograph shows</h3>
          <ul className="mt-4 space-y-3">
            {p.observed.map((o) => (
              <li key={o} className="flex gap-3 text-[0.98rem]">
                <Check className="mt-1 h-4 w-4 shrink-0 text-leaf" /> {o}
              </li>
            ))}
          </ul>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <dl className="divide-y divide-line rounded-3xl border border-line bg-white">
            {facts.map(([k, v]) => (
              <div key={k} className="px-6 py-4">
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate">{k}</dt>
                <dd className={`mt-1 ${v === "Details to be added" ? "text-slate" : "font-medium text-charcoal"}`}>{v}</dd>
              </div>
            ))}
          </dl>
          {techs.length > 0 && (
            <div className="mt-8">
              <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-slate">Related technology</h3>
              <ul className="mt-3 space-y-2">
                {techs.map((t) => (
                  <li key={t.slug}>
                    <Link href={`/technology/${t.slug}`} className="link-arrow">
                      {t.name} <ArrowRight />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line">
          <div className="container-x py-14">
            <h2 className="text-xl text-forest">More projects</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/projects/${o.slug}`} className="group flex items-center gap-5 rounded-2xl border border-line bg-white p-3 pr-5 hover:border-forest">
                    <span className="block h-20 w-24 shrink-0 overflow-hidden rounded-xl">
                      <ProjectPhoto photo={o.photos[0]} sizes="96px" />
                    </span>
                    <span>
                      <span className="block font-display text-lg leading-snug text-forest">{o.title}</span>
                      <span className="text-[0.85rem] text-slate">{shortPlace(o)}, {formatDate(o.photoDate)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <EnquiryCTA context={wa} title="Want a system like this?" />
    </>
  );
}
