import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Phone, Pin } from "@/components/Icons";
import { Diagram } from "@/components/Diagram";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectPhoto } from "@/components/ProjectPhoto";
import { SectionHeader } from "@/components/SectionHeader";
import { brands, company, telHref, yearsInBusiness } from "@/content/company";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { formatDate, projects } from "@/content/projects";
import { publishedTechnologies } from "@/content/technologies";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const hero = projects[0];
  const featured = projects.filter((p) => p.featured);
  const hybrid = publishedTechnologies.find((t) => t.slug === "hybrid-solar");
  const equipment = publishedTechnologies.filter((t) =>
    ["battery-storage", "solar-inverters", "solar-water-heaters", "lightning-protection", "solar-garden-lamps"].includes(t.slug),
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-forest text-paper">
        <div className="container-x grid gap-12 pb-16 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-16 lg:pb-24">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="eyebrow !text-sprout">Since {company.foundedYear} · Solar installation · Pudukkad, Thrissur</p>
            <h1 className="mt-5 text-[length:var(--text-display-xl)] leading-[1.02]">
              Solar power, engineered for Kerala homes and businesses.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/80 md:text-xl">
              For {yearsInBusiness} years we have designed, supplied and installed on-grid and off-grid solar plants, inverters, batteries, solar water heaters and lightning
              protection, sized to your roof, your load and Kerala&apos;s weather.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton context={{ kind: "consultation" }} variant="light" label="Get a Free Consultation on WhatsApp">
                Get a Free Consultation
              </WhatsAppButton>
              <Link href="/technology" className="btn-outline-light">
                Explore our technology <ArrowRight />
              </Link>
            </div>
            <p className="mt-4 text-[0.85rem] text-paper/60">Opens WhatsApp with a ready-to-send message. You review it before sending.</p>
          </div>
          <div className="lg:col-span-5">
            <Link href={`/projects/${hero.slug}`} className="group relative block overflow-hidden rounded-[28px] bg-forest-deep">
              <div className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5]">
                <ProjectPhoto
                  photo={hero.photos[0]}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  priority
                  className="transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute right-4 top-4 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-sprout/70 bg-forest/90 text-center text-paper shadow-lg backdrop-blur sm:h-28 sm:w-28">
                <span className="font-display text-3xl leading-none sm:text-4xl">{yearsInBusiness}+</span>
                <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-sprout">years</span>
                <span className="text-[0.62rem] uppercase tracking-[0.14em] text-paper/70">since {company.foundedYear}</span>
              </div>
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-paper p-4 text-charcoal shadow-lg sm:inset-x-4 sm:bottom-4">
                <span className="tag-real">Our work</span>
                <p className="mt-2 font-display text-lg leading-snug text-forest">{hero.title}</p>
                <p className="mt-1 flex flex-wrap gap-x-4 text-[0.82rem] text-slate">
                  <span className="inline-flex items-center gap-1"><Pin className="h-3.5 w-3.5" /> {hero.address}</span>
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {formatDate(hero.photoDate)}</span>
                </p>
              </div>
            </Link>
          </div>
        </div>
        <div className="border-t border-paper/10">
          <dl className="container-x grid grid-cols-2 gap-y-6 py-7 text-[0.92rem] md:grid-cols-4">
            {[
              ["Experience", `Since ${company.foundedYear}, ${yearsInBusiness}+ years`],
              ["Based in", "Pudukkad, Thrissur"],
              ["Service area", "Across Kerala"],
              ["What we do", "Supply and installation"],
            ].map(([k, v]) => (
              <div key={k} className="pr-4">
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sprout/80">{k}</dt>
                <dd className="mt-1.5 font-medium text-paper">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Introduction */}
      <section className="container-x grid gap-10 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">About Greenline</p>
          <h2 className="mt-3 text-[length:var(--text-display-md)] leading-tight text-forest">
            A solar technology partner from Thrissur since {company.foundedYear}, working across Kerala.
          </h2>
        </div>
        <div className="prose-body text-lg leading-relaxed text-charcoal/80 lg:col-span-6 lg:col-start-7">
          <p>
            Since {company.foundedYear}, {company.name} has been a solar installation and equipment business, based at Highline Tower, Pudukkad. We help homes, shops,
            institutions and farms move to solar with systems that suit the site: grid-connected plants that cut electricity bills,
            and battery-backed systems that keep power on when the grid fails.
          </p>
          <p>
            We handle the complete system, from panels and mounting structures to inverters, batteries, distribution boxes, earthing
            and lightning protection. One team takes responsibility for how it all works together.
          </p>
          <Link href="/about" className="link-arrow mt-6">
            More about us <ArrowRight />
          </Link>
        </div>
      </section>

      {/* Technology index */}
      <section className="border-y border-line bg-stone/60">
        <div className="container-x py-20 md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader eyebrow="Technology" title="The systems we design and install">
              Each technology solves a different problem. Here is what each one does and where it fits.
            </SectionHeader>
            <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/technology" className="link-arrow">
                All technology <ArrowRight />
              </Link>
              <WhatsAppButton variant="link" context={{ kind: "general" }}>Ask us on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <ol className="mt-14 border-t border-line">
            {publishedTechnologies.map((t, i) => (
              <li key={t.slug} className="border-b border-line">
                <Link href={`/technology/${t.slug}`} className="group grid items-baseline gap-2 py-6 md:grid-cols-12 md:gap-6 md:py-7">
                  <span className="font-mono text-sm text-leaf md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-2xl text-forest transition-colors group-hover:text-leaf md:col-span-4 md:text-3xl">{t.name}</span>
                  <span className="text-[0.98rem] leading-relaxed text-charcoal/75 md:col-span-6">{t.short}</span>
                  <span className="hidden justify-self-end text-forest transition-transform group-hover:translate-x-1 md:col-span-1 md:block">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Hybrid showcase */}
      {hybrid && (
        <section className="container-x py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeader eyebrow="Hybrid solar" title="Lower bills, and the lights stay on">
                {hybrid.whatItIs[1]}
              </SectionHeader>
              <ol className="mt-8 space-y-5">
                {hybrid.howItWorks.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="font-mono text-sm text-leaf">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block font-semibold text-forest">{s.title}</span>
                      <span className="text-[0.95rem] text-charcoal/75">{s.body}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
                <WhatsAppButton context={{ kind: "technology", slug: hybrid.slug, name: hybrid.name }} label="Enquire about hybrid solar on WhatsApp">
                  Enquire on WhatsApp
                </WhatsAppButton>
                <Link href={`/technology/${hybrid.slug}`} className="link-arrow">
                  About hybrid systems <ArrowRight />
                </Link>
              </div>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6 md:p-10 lg:col-span-7">
              <Diagram k="hybrid" />
            </div>
          </div>
        </section>
      )}

      {/* On-grid vs off-grid */}
      <section className="container-x py-20 md:py-28">
        <SectionHeader eyebrow="On-grid or off-grid" title="Lower bills, or power through outages?">
          The first question we ask is what you want solar to do. The answer decides the system.
        </SectionHeader>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {(["on-grid-solar", "off-grid-solar"] as const).map((slug) => {
            const t = publishedTechnologies.find((x) => x.slug === slug)!;
            return (
              <article key={slug} className="flex flex-col rounded-3xl border border-line bg-white p-6 md:p-9">
                <p className="eyebrow">{t.eyebrow}</p>
                <h3 className="mt-2 text-3xl text-forest">{t.name}</h3>
                <p className="mt-3 text-charcoal/75">{t.short}</p>
                <div className="mt-6">
                  <Diagram k={t.diagram} />
                </div>
                <ul className="mt-6 space-y-2.5 text-[0.95rem]">
                  {t.advantages.slice(0, 3).map((a) => (
                    <li key={a} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                      {a}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-8">
                  <WhatsAppButton context={{ kind: "technology", slug: t.slug, name: t.name }} variant="solid" className="!px-5 !py-2.5" label={`Enquire about ${t.name} on WhatsApp`}>
                    Enquire on WhatsApp
                  </WhatsAppButton>
                  <Link href={`/technology/${t.slug}`} className="link-arrow">
                    How it works <ArrowRight />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[560px] text-left text-[0.95rem]">
            <caption className="sr-only">Comparison of on-grid and off-grid solar systems</caption>
            <thead className="bg-stone/70 text-[0.78rem] uppercase tracking-[0.12em] text-slate">
              <tr>
                <th scope="col" className="px-5 py-3.5 font-semibold"> </th>
                <th scope="col" className="px-5 py-3.5 font-semibold">On-grid</th>
                <th scope="col" className="px-5 py-3.5 font-semibold">Off-grid</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-white">
              {[
                ["Main purpose", "Reduce electricity bills", "Power without, or despite, the grid"],
                ["Batteries", "Not needed", "Required"],
                ["During a power cut", "Switches off for safety", "Keeps running from battery"],
                ["KSEB connection", "Needed, with net meter", "Not needed"],
                ["Upfront cost", "Lower", "Higher (batteries)"],
              ].map(([k, a, b]) => (
                <tr key={k}>
                  <th scope="row" className="px-5 py-4 font-semibold text-forest">{k}</th>
                  <td className="px-5 py-4">{a}</td>
                  <td className="px-5 py-4">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Equipment strip */}
      <section className="bg-forest text-paper">
        <div className="container-x py-20 md:py-28">
          <SectionHeader light eyebrow="Batteries, inverters and protection" title="Every part of the system, from one team">
            A solar plant is only as good as its weakest component. We supply and install the equipment around the panels too.
          </SectionHeader>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-paper/10 sm:grid-cols-2 lg:grid-cols-5">
            {equipment.map((t) => (
              <li key={t.slug} className="bg-forest">
                <Link href={`/technology/${t.slug}`} className="group flex h-full flex-col p-6 transition-colors hover:bg-forest-deep">
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sprout/80">{t.eyebrow}</span>
                  <span className="mt-3 font-display text-xl leading-snug">{t.name}</span>
                  <span className="mt-3 text-[0.9rem] leading-relaxed text-paper/70">{t.short}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.9rem] font-semibold text-sprout">
                    Learn more <ArrowRight />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Selected projects */}
      <section className="container-x py-20 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader eyebrow="Selected projects" title="Recent installations, photographed on site">
            Real Greenline work, from terraces to a clinic roof, photographed on site by our team. No stock photos.
          </SectionHeader>
          <Link href="/projects" className="link-arrow shrink-0">
            All projects <ArrowRight />
          </Link>
        </div>
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-10">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-y border-line bg-stone/60">
        <div className="container-x grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="How we work" title="From site visit to switch-on" />
          </div>
          <ol className="grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-2 lg:col-span-8">
            {[
              ["Site survey", "We look at your roof, shading, wiring and earthing, and listen to what you need solar to do."],
              ["System design", "We size panels, inverter and batteries to your load and recommend on-grid or off-grid."],
              ["Supply", "Equipment from established manufacturers, matched so the components work well together."],
              ["Installation", "Mounting structure, panels, inverter, AC and DC distribution boxes, earthing and lightning protection, installed neatly."],
              ["Handover", "We test the system and show you how to read the inverter and look after the panels."],
              ["Support", "Call or WhatsApp us whenever you have a question about your system."],
            ].map(([t, d], i) => (
              <li key={t} className="bg-paper p-7">
                <span className="font-mono text-sm text-leaf">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl text-forest">{t}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-charcoal/75">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Brands */}
      <section className="container-x py-16 md:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow">Equipment</p>
            <h2 className="mt-3 text-2xl leading-snug text-forest md:text-3xl">Brands we supply and install</h2>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-4 lg:col-span-8">
            {brands
              .filter((b) => !b.confirmSpelling || ["Waaree", "Vikram Solar", "Supreme", "Solwatt"].includes(b.name))
              .map((b) => (
                <li key={b.name} className="font-display text-2xl text-charcoal/70 md:text-[1.7rem]">
                  {b.name}
                </li>
              ))}
          </ul>
        </div>
      </section>

      {/* Why Greenline */}
      <section className="bg-white">
        <div className="container-x py-20 md:py-28">
          <SectionHeader eyebrow="Why Greenline" title="Straightforward solar, done properly" />
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {[
              [`Experienced since ${company.foundedYear}`, `${yearsInBusiness} years of solar work across Kerala, from our head office in Pudukkad and our branch at Kannadi.`],
              ["The complete system", "Panels, inverters, batteries, water heaters, distribution boxes and lightning protection from one team."],
              ["Work you can see", "Our project photos are genuine, date-stamped site photographs of installations we completed."],
              ["Honest advice", "We explain what a system can and cannot do, including the limits of on-grid during power cuts, before you decide."],
            ].map(([t, d]) => (
              <div key={t} className="border-t-2 border-forest pt-6">
                <h3 className="text-xl text-forest">{t}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-charcoal/75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquiry" className="container-x scroll-mt-24 py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Enquiry" title="Tell us about your site">
              Fill in a few details and send them straight to us on WhatsApp, or ask for a call back. Prefer to talk now? Call us.
            </SectionHeader>
            <WhatsAppButton context={{ kind: "consultation" }} className="mt-8" label="Get a Free Consultation on WhatsApp">
              Get a Free Consultation
            </WhatsAppButton>
            <div className="mt-8 space-y-3">
              {company.phones.map((p) => (
                <div key={p.e164} className="flex flex-wrap items-center gap-3">
                  <a href={telHref(p.e164)} className="inline-flex items-center gap-2 text-xl font-semibold text-forest">
                    <Phone className="h-5 w-5" /> {p.display}
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 md:p-10 lg:col-span-7">
            <EnquiryForm sourcePage="/" compact />
          </div>
        </div>
      </section>
    </>
  );
}
