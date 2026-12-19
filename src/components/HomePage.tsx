"use client";
import Link from "next/link";
import { ArrowRight, Layers3, PhoneMissed } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LeadJourneyExample from "@/components/LeadJourneyExample";
import { PRIMARY_PHONE_DISPLAY, PRIMARY_PHONE_HREF } from "@/app/components/cta";
import {
  SERVICE_GROUP_AI_EMPLOYEES,
  SERVICE_GROUP_INQUIRIES,
  SERVICE_GROUP_OPERATIONS,
} from "@/lib/siteNavigation";

const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange-700 px-6 py-3 font-semibold text-white hover:bg-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-700";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-zinc-950 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,106,0,0.2),transparent_50%)]" />
          <div className="container relative mx-auto grid gap-10 px-5 pb-14 pt-32 sm:px-6 sm:pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14 lg:pt-40">
            <div>
              <p className="inline-block rounded-full bg-black/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-orange-200 backdrop-blur-sm">
                247ROI
              </p>
              <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.06] sm:text-5xl lg:text-6xl">
                Respond to customers faster.
                <br />
                Spend less time on repetitive work.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-200">
                Practical automation, custom software and AI built around your business.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href="/contact"
                  className={button}
                  data-track-event="cta_click"
                  data-track-label="Talk to Brendan"
                  data-track-source="homepage_hero"
                >
                  Talk to Brendan
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10"
                  data-track-event="cta_click"
                  data-track-label="See how it works"
                  data-track-source="homepage_hero"
                >
                  See how it works
                </a>
              </div>
              <p className="mt-6 text-sm text-zinc-400">
                Questions?{" "}
                <a href={PRIMARY_PHONE_HREF} className="font-semibold text-white underline decoration-white/40 underline-offset-4">
                  {PRIMARY_PHONE_DISPLAY}
                </a>
              </p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/[0.06] p-6 sm:p-8 shadow-[0_0_60px_rgba(255,106,0,0.12)]">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-200">Example · missed call → text → portal</p>
                <PhoneMissed className="shrink-0 text-orange-400" aria-hidden />
              </div>
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-zinc-900/80 p-4">
                  <p className="text-xs text-orange-300">Missed call</p>
                  <p className="mt-2 text-sm text-zinc-300">Instant text to the caller in under a minute.</p>
                </div>
                <div className="mr-4 rounded-2xl rounded-tl-none bg-white p-4 text-zinc-900">
                  <p className="text-xs font-bold text-orange-800">TEXT TO CUSTOMER</p>
                  <p className="mt-2 text-sm leading-relaxed">Sorry we missed your call—what can we help with?</p>
                </div>
                <div className="rounded-2xl border border-orange-400/40 bg-orange-500/10 p-4">
                  <p className="text-xs font-bold text-orange-200">PORTAL LEAD CARD</p>
                  <p className="mt-2 text-sm text-white">New reply · alert sent · one-tap call back</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-28 py-14 sm:py-20">
          <div className="container mx-auto px-5 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-widest text-orange-800">How we help</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold sm:text-4xl">Two places to start</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-zinc-600">
              Pick the group that matches your pain today. Every link goes to a real page—not a broken demo.
            </p>
            <div className="mt-10 grid gap-8 lg:grid-cols-3">
              {[SERVICE_GROUP_INQUIRIES, SERVICE_GROUP_OPERATIONS, SERVICE_GROUP_AI_EMPLOYEES].map((group) => (
                <div key={group.title} className="rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-zinc-900">{group.title}</h3>
                  <ul className="mt-6 space-y-4">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="group flex items-start justify-between gap-3 font-semibold text-zinc-800 hover:text-orange-800"
                        >
                          <span>{link.label}</span>
                          <ArrowRight className="h-5 w-5 shrink-0 opacity-40 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link href="/contact" className={`${button} inline-flex`}>
                Talk to Brendan <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        <section id="examples" className="scroll-mt-28 border-y border-zinc-200 bg-zinc-100 py-14 sm:py-20">
          <div className="container mx-auto px-5 sm:px-6">
            <div className="mb-8 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-800">Example</p>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">See the customer experience</h2>
            </div>
            <LeadJourneyExample />
          </div>
        </section>

        <section id="custom-software" className="scroll-mt-28 bg-zinc-950 py-14 text-white sm:py-20">
          <div className="container mx-auto grid gap-8 px-5 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-orange-300">Custom software & AI</p>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">When your business needs more than a standard setup.</h2>
              <p className="mt-5 max-w-2xl leading-relaxed text-zinc-300">
                Dashboards, internal tools, integrations and AI-assisted workflows around the way your team actually works.
              </p>
              <Link className={`${button} mt-7`} href="/contact?offer=custom-software&source=homepage-custom">
                Discuss a custom project <ArrowRight size={17} aria-hidden />
              </Link>
            </div>
            <div className="grid gap-3">
              {[
                ["Custom dashboards", "See jobs, tasks and business data in one useful view."],
                ["Connected workflows", "Move information between the tools you already use."],
                ["Internal apps & AI assistants", "Reduce repetitive work, with approval where judgment matters."],
              ].map(([title, body]) => (
                <div key={title} className="rounded-2xl border border-white/15 p-5">
                  <h3 className="flex items-center gap-3 font-semibold">
                    <Layers3 size={18} className="text-orange-400" aria-hidden />
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{body}</p>
                </div>
              ))}
              <Link href="/demo" className="min-h-11 py-3 text-sm font-semibold text-orange-300 underline underline-offset-4">
                Example dashboard →
              </Link>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="container mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold">A useful setup. A clear handoff.</h2>
            <div className="mt-8 grid gap-7 md:grid-cols-3">
              {[
                ["01", "Choose the first fix", "Look at your calls, inquiries and current tools. Pick one clear problem to address."],
                ["02", "Configure and test", "Agree on wording, routing and when a person should step in. Test before going live."],
                ["03", "Support and improve", "Review replies, bookings and missed handoffs. Adjust around real use."],
              ].map(([n, title, body]) => (
                <div key={n}>
                  <p className="font-display text-xl font-bold text-orange-800">{n}</p>
                  <h3 className="mt-3 text-xl font-bold">{title}</h3>
                  <p className="mt-3 leading-relaxed text-zinc-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-zinc-200 bg-white py-14">
          <div className="container mx-auto flex flex-col justify-between gap-7 px-5 sm:px-6 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold">Talk to Brendan</h2>
              <p className="mt-3 max-w-2xl text-zinc-600">Tell us where customers get stuck. We will suggest a practical first fix.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3">
              <Link className={button} href="/contact">
                Talk to Brendan <ArrowRight size={17} aria-hidden />
              </Link>
              <a href={PRIMARY_PHONE_HREF} className="py-2 text-center font-semibold text-zinc-800">
                {PRIMARY_PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}