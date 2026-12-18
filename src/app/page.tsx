import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

const title = "247ROI | Faster Response & AI for Trades Businesses";
const description =
  "Respond to customers faster. Spend less time on repetitive work. Missed-call text back, AI receptionists, and custom AI employees for trades and service businesses.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export default function Page() {
  return <HomePage />;
}
