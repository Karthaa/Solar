import Link from "next/link";
import { primaryPhone, telHref } from "@/content/company";
import type { WhatsAppContext } from "@/config/whatsapp";
import { ArrowRight, Phone } from "./Icons";
import { WhatsAppButton } from "./WhatsAppButton";

export function EnquiryCTA({ interest, title, text, context }: { interest?: string; title?: string; text?: string; context?: WhatsAppContext }) {
  const href = interest ? `/contact?interest=${encodeURIComponent(interest)}#enquiry` : "/contact#enquiry";
  return (
    <section className="bg-forest text-paper">
      <div className="container-x grid gap-10 py-16 md:py-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="eyebrow !text-sprout">Talk to us</p>
          <h2 className="mt-3 text-[length:var(--text-display-lg)] leading-[1.05]">
            {title ?? "Tell us about your site. We will suggest the right system."}
          </h2>
          <p className="mt-5 max-w-xl text-lg text-paper/80">
            {text ??
              "Share your location, roof type and approximate electricity use. We will call you back to discuss options. There is no obligation."}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <WhatsAppButton context={context ?? { kind: "consultation" }} variant="solid">
            {context ? "Enquire on WhatsApp" : "Get a Free Consultation"}
          </WhatsAppButton>
          <Link href={href} className="btn-outline-light">
            Request a call back <ArrowRight />
          </Link>
          <a href={telHref(primaryPhone.e164)} className="btn-outline-light lg:hidden">
            <Phone /> Call
          </a>
        </div>
      </div>
    </section>
  );
}
