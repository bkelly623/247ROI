import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MissedCallCalculator from "../components/MissedCallCalculator";

export const metadata: Metadata = {
  title: "Missed Call Calculator | 247ROI",
  description:
    "Estimate revenue lost from missed calls with a quick calculator for local businesses.",
  alternates: { canonical: "/missed-call-calculator" },
};

export default function MissedCallCalculatorPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased">
      <Navbar />
      <main className="py-12 px-4">
        <MissedCallCalculator showHeading />
      </main>
      <Footer />
    </div>
  );
}
