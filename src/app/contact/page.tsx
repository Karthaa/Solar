import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { ArrowRight, Phone, Pin } from "@/components/Icons";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { company, directionsUrl, locations, mapEmbedUrl, telHref, whatsappPhones } from "@/content/company";
import { JsonLd, breadcrumbs } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Contact Greenline Solar Plus: call, WhatsApp or visit",
  description:
    "Call or WhatsApp Greenline Solar Plus on +91 95671 35014 or +91 99954 52299, or call +91 97454 23113. Solar installers since 2011. Visit our head office at Highline Tower, Hospital Road, Pudukkad, Thrissur, or our Kannadi branch in Palakkad.",
  alternates: { canonical: "/contact" },
};

type Props = { searchParams: Promise<{ interest?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const { interest } = await searchParams;
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <section className="border-b border-line bg-forest text-paper">
        <div className="container-x grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow !text-sprout">Contact</p>
            <h1 className="mt-4 text-[length:var(--text-display-xl)] leading-[1.02]">Talk to us about your site.</h1>
            <p className="mt-5 max-w-xl text-lg text-paper/80">
              The quickest way to reach us is WhatsApp. Tap the button, check the message and press Send.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
            <WhatsAppButton context={{ kind: "consultation" }} variant="light" label="Get a Free Consultation on WhatsApp">
              Get a Free Consultation
            </WhatsAppButton>
            <div className="flex flex-wrap gap-x-6 gap-y-2 lg:justify-end">
              {company.phones.map((p) => (
                <a key={p.e164} href={telHref(p.e164)} className="inline-flex items-center gap-2 font-semibold text-paper hover:underline">
                  <Phone /> {p.display}
                </a>
              ))}
            </div>
            <p className="text-[0.85rem] text-paper/60">
              All numbers take calls. {whatsappPhones.map((p) => p.display).join(" and ")} also take WhatsApp messages.
            </p>
            <p className="text-[0.85rem] text-paper/70">
              Prefer email?{" "}
              <a href={`mailto:${company.email}?subject=${encodeURIComponent("Solar enquiry from the website")}`} className="font-semibold text-paper underline underline-offset-4">
                {company.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section id="enquiry" className="container-x scroll-mt-24 py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[length:var(--text-display-md)] leading-tight text-forest">Send your details</h2>
            <p className="mt-4 leading-relaxed text-charcoal/75">
              Fill in a few details and we will prepare the WhatsApp message for you. Or ask us to call you back.
            </p>
            <ul className="mt-8 space-y-3 text-[0.95rem] text-charcoal/80">
              <li>· Your district helps us plan the site visit.</li>
              <li>· Your bill or units used helps us size the system.</li>
              <li>· On WhatsApp, you check the message and press Send yourself.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 md:p-10 lg:col-span-8">
            <EnquiryForm sourcePage="/contact" defaultInterest={interest} />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-stone/50">
        <div className="container-x py-16 md:py-24">
          <h2 className="text-[length:var(--text-display-md)] leading-tight text-forest">Visit us</h2>
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {locations.map((l) => (
              <article key={l.id} id={l.id} className="scroll-mt-24 overflow-hidden rounded-3xl border border-line bg-white">
                <iframe
                  title={`Map showing ${company.name}, ${l.name}`}
                  src={mapEmbedUrl(l)}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="aspect-[16/10] w-full border-0 bg-stone"
                />
                <div className="p-7">
                  <p className="eyebrow">{l.role}</p>
                  <h3 className="mt-2 text-2xl text-forest">{l.name}</h3>
                  <p className="mt-3 flex gap-2 leading-relaxed text-charcoal/80">
                    <Pin className="mt-1 h-4 w-4 shrink-0 text-leaf" /> {l.address}
                  </p>
                  {l.hours && <p className="mt-2 pl-6 text-[0.9rem] text-slate">{l.hours}</p>}
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a href={directionsUrl(l)} target="_blank" rel="noopener noreferrer" className="btn-primary !py-2.5">
                      Get directions <ArrowRight />
                    </a>
                    {l.placeUrl && (
                      <a href={l.placeUrl} target="_blank" rel="noopener noreferrer" className="btn-outline !py-2.5">
                        Open in Google Maps
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
