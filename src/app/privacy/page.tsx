import type { Metadata } from "next";
import { company } from "@/content/company";

export const metadata: Metadata = { title: "Privacy", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <section className="container-x max-w-3xl py-16 md:py-24">
      <h1 className="text-[length:var(--text-display-lg)] text-forest">Privacy</h1>
      <div className="prose-body mt-8 leading-relaxed text-charcoal/80">
        <p>
          When you send an enquiry through this website, {company.name} receives the details you enter: your name, phone number, district,
          the type of site, the technology you are interested in, and any message or electricity-use information you choose to add.
        </p>
        <p>We use these details only to respond to your enquiry. We do not sell or share them with anyone else.</p>
        <p>
          If you choose WhatsApp, the message opens in your own WhatsApp app and is sent only when you press Send. WhatsApp&apos;s own privacy
          policy then applies to that conversation.
        </p>
        <p>
          The enquiry form uses Cloudflare Turnstile to block spam. We store a one-way hash of your network address for a short time to
          limit repeated submissions. The site uses no advertising cookies.
        </p>
        <p>To have your enquiry details deleted, WhatsApp or call us on {company.phones[0].display}, or email {company.email}.</p>
      </div>
    </section>
  );
}
