import type { Metadata } from "next";
import { bidDemoJsonLd } from "@/lib/bidDemo";
import SeoLandingPage from "@/components/SeoLandingPage";
import { getSeoLandingPage, seoPageJsonLd } from "@/lib/seoLandingPages";

const page = getSeoLandingPage("construction-bid-automation")!;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: `/${page.slug}` },
  openGraph: {
    title: page.title,
    description: page.description,
    url: `/${page.slug}`,
  },
};

export default function RoutePage() {
  return (
    <>
      {[...seoPageJsonLd(page), bidDemoJsonLd()].map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}
      <SeoLandingPage page={page} />
    </>
  );
}