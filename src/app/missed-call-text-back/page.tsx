import type { Metadata } from "next";
import MissedCallTextBackLanding from "@/components/MissedCallTextBackLanding";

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
};

export default function Page() {
  return <MissedCallTextBackLanding />;
}