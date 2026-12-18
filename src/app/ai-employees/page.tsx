import type { Metadata } from "next";
import AiEmployeesPage from "@/components/AiEmployeesPage";
import { serviceJsonLd } from "@/lib/serviceSchema";

export const metadata: Metadata = {
  title: "Custom AI Employees for Service Businesses | 247ROI",
  description:
    "247ROI builds custom AI employee software for almost any computer-based workflow: lead response, follow-up, estimating support, bidding, takeoffs, inboxes, reporting, and operations.",
  alternates: { canonical: "/ai-employees" },
  openGraph: {
    title: "Custom AI Employees for Service Businesses | 247ROI",
    description:
      "247ROI builds custom AI employee software for almost any computer-based workflow: lead response, follow-up, estimating support, bidding, takeoffs, inboxes, reporting, and operations.",
    url: "/ai-employees",
  },
};

const serviceSchema = serviceJsonLd({
  name: "Custom AI employees",
  description:
    "Custom AI employee software for computer-based workflows: lead response, follow-up, estimating support, inboxes, reporting, and operations.",
  path: "/ai-employees",
});

export default function AiEmployeesRoutePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <AiEmployeesPage />
    </>
  );
}
