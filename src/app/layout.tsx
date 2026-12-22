import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Poppins } from "next/font/google";
import { ActionBar } from "@/components/ActionBar";
import { EnquiryDock } from "@/components/EnquiryDock";
import { LeadPopup } from "@/components/LeadPopup";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"], style: ["normal", "italic"] });
// Manrope is kept only for the logo wordmark.
const manrope = Manrope({ subsets: ["latin"], weight: ["800"], variable: "--font-manrope", display: "swap" });
const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Exora Orchards | Managed Pomegranate Farmland near Bengaluru",
    template: "%s | Exora Orchards",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "managed farmland",
    "farmland near Bangalore",
    "agricultural land Penukonda",
    "pomegranate farm investment",
    "managed farmland Andhra Pradesh",
    "farmland investment India",
    "Bhagwa pomegranate orchard",
    "agricultural land for sale near Bangalore",
    "Exora Orchards",
  ],
  authors: [{ name: site.company }],
  creator: site.company,
  publisher: site.company,
  formatDetection: { telephone: true, email: true, address: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title: "Exora Orchards | Own a Pomegranate Orchard near Bengaluru",
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: "Exora Orchards", description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 } },
  category: "agriculture",
};

export const viewport: Viewport = {
  themeColor: "#1f3a2b",
  width: "device-width",
  initialScale: 1,
};

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.company,
      url: site.url,
      logo: `${site.url}/icon-512.png`,
      description: site.description,
      telephone: site.contact.phone,
      email: site.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.contact.address.street,
        addressLocality: site.contact.address.city,
        addressRegion: site.contact.address.region,
        postalCode: site.contact.address.postalCode,
        addressCountry: site.contact.address.country,
      },
      contactPoint: [{ "@type": "ContactPoint", telephone: site.contact.phone, contactType: "sales", areaServed: "IN", availableLanguage: ["en", "hi", "kn", "te"] }],
      sameAs: Object.values(site.social).filter(Boolean),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Place",
      "@id": `${site.url}/#orchard`,
      name: "Exora Orchards, Penukonda",
      description: `${site.farm.acres}-acre managed ${site.farm.crop} orchard on the NH-44 Bengaluru–Hyderabad corridor.`,
      address: { "@type": "PostalAddress", addressLocality: "Penukonda", addressRegion: "Andhra Pradesh", addressCountry: "IN" },
      geo: { "@type": "GeoCoordinates", latitude: site.farm.geo.lat, longitude: site.farm.geo.lng },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${fraunces.variable} ${manrope.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ActionBar />
        <EnquiryDock />
        <LeadPopup />
        <JsonLd data={orgLd} />
      </body>
    </html>
  );
}
