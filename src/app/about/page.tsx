import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryCTA } from "@/components/EnquiryCTA";
import { ArrowRight } from "@/components/Icons";
import { company, locations, yearsInBusiness } from "@/content/company";
import { publishedTechnologies } from "@/content/technologies";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "About Greenline Solar Plus, Pudukkad, Thrissur",
  description:
    "Greenline Solar Plus is a solar installation and equipment business based in Pudukkad, Thrissur, with a branch at Kannadi, Palakkad, serving customers across Kerala.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <section className="border-b border-line">
        <div className="container-x grid gap-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">About us · Since {company.foundedYear}</p>
            <h1 className="mt-4 text-[length:var(--text-display-xl)] leading-[1.02] text-forest">Solar, done the way we would want it at home.</h1>
          </div>
          <div className="prose-body text-lg leading-relaxed text-charcoal/80 lg:col-span-5 lg:pt-4">
            <p>
              {company.name} has been a solar installation and equipment business since {company.foundedYear}, with{" "}
              {yearsInBusiness} years of experience in solar. Our head office is at Highline Tower on Hospital Road, Pudukkad,
              in Thrissur district, and we have a branch at Kannadi in Palakkad.
            </p>
            <p>We work with homes, shops, institutions and farms across Kerala, from the first site visit to the finished installation.</p>
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-[length:var(--text-display-md)] leading-tight text-forest">What we do</h2>
          <p className="mt-4 text-charcoal/75">We are both an installer and an equipment dealer, so we can design the system and supply the parts it needs.</p>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-2 lg:col-span-8">
          {publishedTechnologies.map((t) => (
            <li key={t.slug} className="bg-paper">
              <Link href={`/technology/${t.slug}`} className="group flex h-full items-start justify-between gap-4 p-6 hover:bg-white">
                <span>
                  <span className="block font-display text-xl text-forest">{t.name}</span>
                  <span className="mt-1 block text-[0.9rem] text-charcoal/70">{t.eyebrow}</span>
                </span>
                <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-leaf transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-y border-line bg-stone/50">
        <div className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[length:var(--text-display-md)] leading-tight text-forest">How we think about solar</h2>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8">
            {[
              ["Fit the system to the site", "Roof, shading, load and the problem you want solved decide the design, not a standard package."],
              ["Explain the trade-offs", "On-grid, off-grid and hybrid each have limits. We tell you what they are before you choose."],
              ["Install it neatly", "Proper distribution boxes, conduit, earthing and lightning protection. The parts you don't see matter."],
              ["Stay reachable", "Two phone lines, both on WhatsApp, and offices in Thrissur and Palakkad districts."],
            ].map(([t, d]) => (
              <div key={t} className="border-t-2 border-forest pt-5">
                <h3 className="text-xl text-forest">{t}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-[length:var(--text-display-md)] leading-tight text-forest">Where we work</h2>
          <p className="mt-4 text-charcoal/75">
            We serve customers across Kerala from two offices. Contact person: {company.contactPerson}.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
          {locations.map((l) => (
            <div key={l.id} className="rounded-3xl border border-line bg-white p-7">
              <p className="eyebrow">{l.role}</p>
              <h3 className="mt-2 text-2xl text-forest">{l.name}</h3>
              <p className="mt-3 leading-relaxed text-charcoal/75">{l.address}</p>
              <Link href={`/contact#${l.id}`} className="link-arrow mt-5">
                Map and directions <ArrowRight />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <EnquiryCTA />
    </>
  );
}
