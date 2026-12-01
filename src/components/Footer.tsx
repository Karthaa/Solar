import Link from "next/link";
import { Logo } from "./Logo";
import { company, directionsUrl, locations, telHref, yearsInBusiness } from "@/content/company";
import { WhatsAppButton } from "./WhatsAppButton";
import { publishedTechnologies } from "@/content/technologies";
import { nav } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-forest-deep pb-28 text-paper/80 lg:pb-0">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo light className="h-20" />
          <p className="mt-6 inline-flex items-center rounded-full border border-sprout/40 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sprout">
            Since {company.foundedYear} · {yearsInBusiness}+ years
          </p>
          <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed">
            Solar installation and equipment supply from Pudukkad, Thrissur, for homes and businesses across Kerala.
          </p>
        </div>
        <div className="md:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sprout">Technology</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {publishedTechnologies.map((t) => (
              <li key={t.slug}>
                <Link href={`/technology/${t.slug}`} className="hover:text-paper">{t.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sprout">Company</h2>
          <ul className="mt-4 space-y-2.5 text-[0.95rem]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-paper">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-sprout">Contact</h2>
          <address className="mt-4 space-y-3 text-[0.95rem] not-italic leading-relaxed">
            <p>{company.contactPerson}</p>
            {locations.map((l) => (
              <p key={l.id}>
                <span className="font-semibold text-paper">{l.name}</span> <span className="text-paper/60">· {l.role}</span>
                <br />
                {l.address}
                <br />
                <a href={directionsUrl(l)} target="_blank" rel="noopener noreferrer" className="text-sprout underline-offset-4 hover:underline">
                  Get directions
                </a>
              </p>
            ))}
            {company.phones.map((p) => (
              <p key={p.e164}>
                <a href={telHref(p.e164)} className="font-semibold text-paper hover:underline">{p.display}</a>
              </p>
            ))}
            <p>
              <a href={`mailto:${company.email}`} className="break-all text-paper/80 hover:text-paper hover:underline">{company.email}</a>
            </p>
          </address>
          <WhatsAppButton variant="light" className="mt-6 !py-2.5">Enquire on WhatsApp</WhatsAppButton>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="container-x flex flex-col gap-3 py-6 text-[0.8rem] text-paper/60 md:flex-row md:items-center md:justify-between">
          <p>© {year} {company.name}. All rights reserved.</p>
          <p>
            Project photographs are genuine Greenline installations. Technology diagrams are illustrative.{" "}
            <Link href="/privacy" className="underline hover:text-paper">Privacy</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
