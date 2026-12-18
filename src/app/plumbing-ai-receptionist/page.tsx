import type { Metadata } from "next";
import PlumbingLandingPage from "@/components/PlumbingLandingPage";
import { serviceJsonLd } from "@/lib/serviceSchema";

export const metadata: Metadata = {
  title: "Plumbing Missed-Call Recovery | 247ROI",
  description:
    "24/7 missed-call capture and instant follow-up for plumbing companies. No upfront setup cost for qualified businesses — continue only if it creates value.",
  alternates: { canonical: "/plumbing-ai-receptionist" },
  openGraph: {
    title: "Plumbing Missed-Call Recovery | 247ROI",
    description:
      "24/7 missed-call capture and instant follow-up for plumbing companies. No upfront setup cost for qualified businesses — continue only if it creates value.",
    url: "/plumbing-ai-receptionist",
  },
};

const serviceSchema = serviceJsonLd({
  name: "Plumbing missed-call recovery and AI receptionist",
  description:
    "24/7 missed-call capture and instant follow-up for plumbing companies.",
  path: "/plumbing-ai-receptionist",
});

export default function PlumbingRoutePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PlumbingLandingPage />
    </>
  );
}
