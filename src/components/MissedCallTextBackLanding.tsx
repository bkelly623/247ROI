import Link from "next/link";
import { ArrowRight, Check, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LeadCaptureVisual } from "@/components/LeadCapture";
import { MISSED_CALL_TEXT_BACK_PRICING } from "@/lib/missedCallPricing";
import { PRIMARY_PHONE_DISPLAY, PRIMARY_PHONE_HREF } from "@/app/components/cta";

const offerButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange-700 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-800";

const faq = [
  ["How does call forwarding work?", "We review your carrier and phone setup on a short call. Most business lines can forward missed or unanswered calls so an instant text can go out when you do not pick up."],
  ["Can I keep my business number?", "Yes in most cases—you keep the number customers already know. We confirm compatibility before you start the trial."],
  ["Is there a contract?", "No long-term contract. You can cancel anytime after the trial if it is not a fit."],
  ["What does the customer receive?", "A short, helpful text—usually within a minute of a missed call—inviting them to reply with what they need."],
  ["What do I see as the owner?", "Replies show up as a lead conversation in your portal, with alerts so someone on your team can respond or call back."],
];

const walkthrough = [
  ["Missed call", "You are on a job or with another customer. The call goes unanswered."],
  ["Instant text", "An automated text goes to eligible mobile callers: sorry we missed you—what can we help with?"],
  ["They reply", "The customer texts back with their request instead of leaving voicemail."],
  ["You follow up", "Your portal shows the thread, alerts your team, and you reply or call back from one place."],
];

export default function MissedCallTextBackLanding() {
  const { headline, premium, trialCta, contactHref } = MISSED_CALL_TEXT_BACK_PRICING;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-zinc-950 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(234,88,12,0.18),transparent_65%)]" />
          <div className="container relative mx-auto grid gap-10 px-5 pb-16 pt-28 sm:px-6 sm:pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-orange-300">Missed-call text back</p>
              <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] sm:text-5xl lg:text-6xl">
                Miss the call. Not the chance to win the customer.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
                When you cannot answer, eligible callers get a prompt text in under a minute. You stay in the conversation
                instead of playing voicemail tag.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={contactHref} className={offerButton} data-track-event="cta_click" data-track-source="missed-call-text-back">
                  {trialCta}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
                <a href="#walkthrough" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold hover:bg-white/10">
                  See how it works
                </a>
              </div>
            </div>
            <LeadCaptureVisual voice={false} />
          </div>
        </section>

        <section className="border-b border-zinc-200 bg-white py-14">
          <div className="container mx-auto grid gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold">What the customer receives</h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600">Example thread—wording is customized for your business.</p>
              <div className="mt-6 space-y-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-5">
                <div className="mr-8 rounded-2xl rounded-tl-sm bg-white p-3 text-sm shadow-sm">
                  <p className="text-[10px] font-bold uppercase text-orange-800">Your business</p>
                  <p className="mt-1">Sorry we missed your call—what can we help you with today?</p>
                </div>
                <div className="ml-8 rounded-2xl rounded-tr-sm bg-orange-100 p-3 text-sm">
                  <p className="text-[10px] font-bold uppercase text-orange-900">Customer</p>
                  <p className="mt-1">Need someone to take a look at my AC—it stopped cooling.</p>
                </div>
                <div className="mr-8 rounded-2xl rounded-tl-sm bg-white p-3 text-sm shadow-sm">
                  <p className="mt-1">Thanks—we got it. A team member will follow up shortly. Reply STOP to opt out.</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold">What you see next</h2>
              <p className="mt-4 leading-relaxed text-zinc-600">
                A lead card in your portal with the caller, the message thread, and one-tap reply or call back. Your phone
                gets an alert so nothing sits unread.
              </p>
              <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-900 p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-widest text-orange-300">Portal · new lead</p>
                <p className="mt-3 font-semibold">Missed call → text reply</p>
                <p className="mt-2 text-sm text-zinc-300">AC not cooling · callback requested</p>
                <p className="mt-4 flex gap-3 text-sm font-semibold text-orange-300">
                  <span>Reply</span>
                  <span>Call back</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="walkthrough" className="scroll-mt-28 py-16 sm:py-20">
          <div className="container mx-auto px-5 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-700">Walkthrough</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">From missed call to booked conversation</h2>
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {walkthrough.map(([title, body], i) => (
                <div key={title} className="rounded-2xl border border-zinc-200 bg-white p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-orange-800">{i + 1}</span>
                  <h3 className="mt-5 text-lg font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">{body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-zinc-500">Illustrative steps—not a guarantee of delivery to every number.</p>
          </div>
        </section>

        <section className="border-y border-zinc-200 bg-white py-14">
          <div className="container mx-auto max-w-3xl px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold">Guided setup & compatibility</h2>
            <p className="mt-5 leading-relaxed text-zinc-600">
              We handle number setup and sender registration with you on a quick call. Missed-call text back works with most
              business lines—we check your carrier and phone configuration before you go live.
            </p>
            <ul className="mt-6 space-y-3">
              {["Keep the number customers already dial", "Confirm forwarding and messaging eligibility", "Agree on message wording and who gets alerts", "Test before the trial goes live"].map((item) => (
                <li key={item} className="flex gap-3 text-sm font-medium">
                  <Check className="h-5 w-5 shrink-0 text-orange-600" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="booking-reviews" className="scroll-mt-28 py-14">
          <div className="container mx-auto max-w-3xl px-5 text-center sm:px-6">
            <h2 className="font-display text-3xl font-bold">Pricing</h2>
            <p className="mt-5 text-xl font-semibold text-zinc-900">{headline}</p>
            <p className="mt-2 text-lg text-zinc-700">{premium}</p>
            <Link href={contactHref} className={`${offerButton} mt-8`} data-track-event="cta_click" data-track-source="missed-call-pricing">
              {trialCta}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </section>

        <section className="border-t border-zinc-200 bg-white py-14">
          <div className="container mx-auto max-w-4xl px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold">More ways we help trades businesses</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600">
              Missed-call text back is one entry point. Explore related services or read the full{" "}
              <Link href="/faq" className="font-semibold text-orange-800 underline-offset-2 hover:underline">
                FAQ
              </Link>
              .
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {[
                { href: "/plumbing-ai-receptionist", label: "Plumbing AI receptionist" },
                { href: "/hvac-ai-receptionist", label: "HVAC AI receptionist" },
                { href: "/ai-employees", label: "Custom AI employees" },
                { href: "/services", label: "All services" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex rounded-full border border-zinc-300 px-4 py-2 text-sm font-semibold hover:border-orange-400 hover:text-orange-800"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-zinc-200 bg-orange-50 py-16">
          <div className="container mx-auto max-w-4xl px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold">FAQ</h2>
            <div className="mt-7 divide-y divide-zinc-200">
              {faq.map(([q, a]) => (
                <details key={q} className="group py-5">
                  <summary className="cursor-pointer py-1 pr-4 text-base font-semibold">{q}</summary>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-600">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-14">
          <div className="container mx-auto flex flex-col items-center gap-4 px-5 text-center sm:px-6">
            <h2 className="font-display text-2xl font-bold">Ready to try it on your line?</h2>
            <Link href={contactHref} className={offerButton}>
              {trialCta}
            </Link>
            <a href={PRIMARY_PHONE_HREF} className="inline-flex min-h-11 items-center gap-2 font-semibold text-zinc-800">
              <Phone className="h-4 w-4" aria-hidden />
              {PRIMARY_PHONE_DISPLAY}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}