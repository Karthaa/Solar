import { company, fullAddress } from "@/content/company";
import { siteUrl } from "./site";

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: company.name,
  foundingDate: String(company.foundedYear),
  description:
    "Solar installation and equipment dealership in Pudukkad, Thrissur, since 2011. On-grid and off-grid solar plants, solar panels, inverters, inverter batteries, solar water heaters, lightning arresters and solar garden lamps across Kerala.",
  url: siteUrl,
  image: `${siteUrl}/og-image.jpg`,
  logo: `${siteUrl}/brand/greenline-logo.png`,
  telephone: company.phones.map((p) => p.e164),
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address.line1,
    addressLocality: company.address.locality,
    addressRegion: company.address.state,
    addressCountry: "IN",
  },
  areaServed: { "@type": "State", name: "Kerala" },
  contactPoint: company.phones.map((p) => ({ "@type": "ContactPoint", telephone: p.e164, contactType: "customer service", areaServed: "IN-KL" })),
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
};

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${siteUrl}${it.path}` })),
  };
}
