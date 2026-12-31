import type { Metadata } from "next";
import HomePage, { HOME_FAQS } from "@/components/HomePage";
import { SITE_URL } from "@/lib/site";
import { bidDemoJsonLd } from "@/lib/bidDemo";

const title = "AI Employees for Contractors | Estimating, Follow-Up, Office | 247ROI";
const description =
  "AI employees for contractors. They line up bids, follow up on quotes and handle office work 24/7. You approve what goes out. Philadelphia area.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
  url: SITE_URL,
};

export default function Page() {
  return (
    <>
      {[faqJsonLd, bidDemoJsonLd()].map((item, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />
      ))}
      <HomePage />
    </>
  );
}
