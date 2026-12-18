import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import ConditionalChatWidget from "./components/ConditionalChatWidget";
import { SITE_URL } from "@/lib/site";
import { PRIMARY_PHONE_HREF } from "@/app/components/cta";

export const metadata: Metadata = {
  title: "247ROI | Faster Response & AI for Trades Businesses",
  description:
    "Respond to customers faster. Spend less time on repetitive work. Missed-call text back, AI receptionists, and custom AI employees for trades and service businesses.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "247ROI | Faster Response & AI for Trades Businesses",
    description:
      "Respond to customers faster. Spend less time on repetitive work. Missed-call text back, AI receptionists, and custom AI employees for trades and service businesses.",
    url: SITE_URL,
    siteName: "247ROI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        alt: "247ROI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "247ROI | Faster Response & AI for Trades Businesses",
    description:
      "Respond to customers faster. Spend less time on repetitive work. Missed-call text back, AI receptionists, and custom AI employees for trades and service businesses.",
    images: ["/twitter-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${SITE_URL}/#localbusiness`,
    name: "247ROI LLC",
    alternateName: "247ROI",
    url: SITE_URL,
    image: `${SITE_URL}/site-logo.png`,
    description:
      "AI employees, missed-call text back, AI receptionists, and custom automation for trades and service businesses.",
    telephone: PRIMARY_PHONE_HREF.replace(/^tel:/, ""),
    email: "brendan@get247roi.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Broomall",
      addressRegion: "PA",
      addressCountry: "US",
    },
    areaServed: "United States",
    priceRange: "$$",
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "247ROI",
    url: SITE_URL,
    logo: `${SITE_URL}/site-logo.png`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: PRIMARY_PHONE_HREF.replace(/^tel:/, ""),
        contactType: "customer service",
        areaServed: "US",
      },
    ],
    sameAs: [SITE_URL],
    slogan: "Find the bottlenecks worth fixing first, then build practical systems that save time and create ROI.",
    knowsAbout: [
      "business systems consulting",
      "business process automation",
      "AI automation consulting",
      "workflow automation",
      "missed-call text back",
      "AI employees",
      "managed AI employees",
      "AI workflow automation",
      "custom AI agents",
      "AI estimator assistant",
      "AI operations coordinator",
      "AI inbox automation",
      "AI admin workflow automation",
      "AI takeoff assistant",
      "custom business dashboards",
      "internal business apps",
      "custom software workflows",
      "robotics integration planning",
      "local business automation",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "247ROI",
    url: SITE_URL,
    description:
      "Custom automations, dashboards, internal apps, AI agents, and business systems for owners and operators.",
    inLanguage: "en-US",
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="antialiased min-h-screen">
        <Providers>{children}</Providers>
        <ConditionalChatWidget />
      </body>
    </html>
  );
}
