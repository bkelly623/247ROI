import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_FAQ, faqPageJsonLd } from "@/lib/faqContent";

const title = "FAQ | Missed Calls, Pricing & AI Employees | 247ROI";
const description =
  "Plain answers on missed-call text back, 30-day trial, $97/mo pricing, setup, keeping your number, and what a 247ROI AI employee is.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faq" },
  openGraph: {
    title,
    description,
    url: "/faq",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const related = [
  { href: "/missed-call-text-back", label: "Missed-call text back" },
  { href: "/plumbing-ai-receptionist", label: "Plumbing AI receptionist" },
  { href: "/hvac-ai-receptionist", label: "HVAC AI receptionist" },
  { href: "/ai-employees", label: "Custom AI employees" },
  { href: "/services", label: "All services" },
  { href: "/contact", label: "Contact" },
];

export default function FaqPage() {
  const jsonLd = faqPageJsonLd(SITE_FAQ);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="container mx-auto max-w-3xl px-5 pb-20 pt-28 sm:px-6 sm:pt-36">
        <p className="text-xs font-semibold uppercase tracking-widest text-orange-700">FAQ</p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
          Questions about missed-call text back and AI employees
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-zinc-600">
          Respond to customers faster. Spend less time on repetitive work. These answers describe how 247ROI helps
          trades and service businesses—not invented results or client counts.
        </p>
        <div className="mt-10 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white px-6">
          {SITE_FAQ.map((item) => (
            <section key={item.question} className="py-6">
              <h2 className="text-lg font-bold">{item.question}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.answer}</p>
            </section>
          ))}
        </div>
        <nav className="mt-12" aria-label="Related services">
          <h2 className="font-display text-xl font-bold">Related pages</h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {related.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold hover:border-orange-400 hover:text-orange-800"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Footer />
    </div>
  );
}