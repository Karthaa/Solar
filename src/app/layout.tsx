import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { JsonLd, localBusiness } from "@/lib/jsonld";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Greenline Solar Plus | Solar installation in Thrissur and across Kerala",
    template: "%s | Greenline Solar Plus",
  },
  description:
    "Since 2011, Greenline Solar Plus has designed and installed on-grid and off-grid solar systems, inverters, batteries, solar water heaters and lightning protection for homes and businesses across Kerala. Based in Pudukkad, Thrissur.",
  applicationName: "Greenline Solar Plus",
  keywords: [
    "solar installation Kerala",
    "solar company Thrissur",
    "solar energy solutions Kerala",
    "on-grid solar Kerala",
    "off-grid solar Kerala",
    "solar Pudukkad",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Greenline Solar Plus",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Rooftop solar array installed by Greenline Solar Plus in Pananchery, Kerala" }],
  },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0f3d2e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <JsonLd data={localBusiness} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
