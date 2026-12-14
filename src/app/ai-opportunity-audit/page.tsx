import type { Metadata } from "next";
import WorkflowReviewPage from "@/components/WorkflowReviewPage";

export const metadata: Metadata = {
  title: "Workflow review with Brendan | 247ROI",
  description:
    "Tell Brendan what repetitive task or customer follow-up you want to improve. He will text or call you within one business day.",
  alternates: { canonical: "/ai-opportunity-audit" },
  openGraph: {
    title: "Workflow review | 247ROI",
    description: "One question. A real follow-up from Brendan.",
    url: "/ai-opportunity-audit",
  },
};

/** Legacy audit UI lives in @/components/hire (unlinked) for a future rebuild. */
export default function WorkflowReviewRoute() {
  return <WorkflowReviewPage />;
}