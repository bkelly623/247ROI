import type { Metadata } from "next";
import MissedCallTextBackLanding from "@/components/MissedCallTextBackLanding";
import { serviceJsonLd } from "@/lib/serviceSchema";

export const metadata: Metadata = {
  title: "Missed-Call Text Back for Your Business | 247ROI",
  description:
    "Turn eligible missed calls into text conversations. Give callers a prompt response and your team a clear next step.",
  alternates: { canonical: "/missed-call-text-back" },
  openGraph: {
    title: "Missed-Call Text Back | 247ROI",
    description: "Miss the call. Not the chance to win the customer.",
    url: "/missed-call-text-back",
  },
  twitter: {
    card: "summary_large_image",
    title: "Missed-Call Text Back for Your Business | 247ROI",
    description:
      "Turn eligible missed calls into text conversations. Give callers a prompt response and your team a clear next step.",
  },
};

const serviceSchema = serviceJsonLd({
  name: "Missed-call text back",
  description:
    "Turn eligible missed calls into text conversations so trades businesses can reply faster instead of playing voicemail tag.",
  path: "/missed-call-text-back",
});

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <MissedCallTextBackLanding />
    </>
  );
}