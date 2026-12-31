import Link from "next/link";
import { ArrowRight, Calculator, ClipboardList, MessageSquareReply } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoVideo from "@/components/DemoVideo";
import WorkflowVisual from "@/components/WorkflowVisual";
import { PRIMARY_PHONE_DISPLAY, PRIMARY_PHONE_HREF } from "@/app/components/cta";
import { getSeoLandingPage } from "@/lib/seoLandingPages";

const button =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange-700 px-7 py-3 font-semibold text-white hover:bg-orange-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500";

const JOBS = [
  {
    icon: Calculator,
    title: "Estimating and bids",
    href: "/construction-bid-automation",
    body: "Reads every invite, plan set and sub quote. Shows you what is missing before you carry the number.",
    points: ["Due dates and addenda on one list", "Sub quotes lined up side by side", "Your estimator sets the price"],
  },
  {
    icon: MessageSquareReply,
    title: "Quote follow-up",
    href: "/ai-quote-follow-up",
    body: "Keeps track of every quote you sent and writes the next message, so good jobs stop going quiet.",
    points: ["Day 2, 7, 14 and 30 check-ins", "Written for that customer and that job", "Stops when they answer"],
  },
  {
    icon: ClipboardList,
    title: "Office work",
    href: "/ai-office-manager-for-contractors",
    body: "Sorts the inbox, answers new leads, updates job records and tells you what needs you today.",
    points: ["New leads sorted by urgency", "Replies written and waiting", "A short list every morning"],
  },
];

export const HOME_FAQS = [
  {
    question: "What is an AI employee?",
    answer:
      "It is software that does a job in your office the way a person would. It reads what comes in, does the next step in the programs you already use, and asks you before anything goes to a customer.",
  },
  {
    question: "Will it send things without me knowing?",
    answer: "No. Prices, bids and customer messages wait for a person to approve them.",
  },
  {
    question: "Do I have to switch software?",
    answer:
      "Usually not. We build around the email, spreadsheets and job software you already have. We check that each one allows it before we promise anything.",
  },
  {
    question: "How is this different from ChatGPT?",
    answer:
      "ChatGPT waits for you to open it and paste things in. An AI employee starts on its own when a quote or a lead shows up, and puts the finished work where it belongs.",
  },
];

export default function HomePage() {
  const followUp = getSeoLandingPage("ai-quote-follow-up")?.exampleWorkflows?.[0];
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(255,106,0,0.32),transparent_55%)]" />
          <div className="container relative mx-auto grid gap-10 px-5 pb-16 pt-32 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-40">
            <div>
              <h1 className="font-display text-4xl font-bold leading-[1.04] sm:text-5xl xl:text-6xl">
                AI employees for contractors.
                <span className="mt-2 block text-orange-500">On the job 24/7.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-200">
                They line up your bids, chase your quotes and keep the office moving. You approve everything that goes out.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href="/contact" className={button} data-track-event="cta_click" data-track-label="Talk to us" data-track-source="homepage_hero">
                  Talk to us <ArrowRight size={17} aria-hidden />
                </Link>
                <a
                  href={PRIMARY_PHONE_HREF}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 py-3 font-semibold text-white hover:bg-white/10"
                  data-track-event="phone_click"
                  data-track-source="homepage_hero"
                >
                  {PRIMARY_PHONE_DISPLAY}
                </a>
              </div>
            </div>
            <DemoVideo />
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-28 bg-zinc-50 py-16 text-zinc-950 sm:py-24">
          <div className="container mx-auto px-5 sm:px-6">
            <h2 className="max-w-3xl font-display text-3xl font-bold sm:text-5xl">Three jobs contractors hand over first.</h2>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {JOBS.map(({ icon: Icon, ...job }) => (
                <Link
                  key={job.href}
                  href={job.href}
                  className="group flex flex-col rounded-3xl border border-zinc-200 bg-white p-7 transition hover:-translate-y-1 hover:border-orange-400 hover:shadow-xl"
                >
                  <Icon className="h-9 w-9 text-orange-600" aria-hidden />
                  <h3 className="mt-5 font-display text-2xl font-bold">{job.title}</h3>
                  <p className="mt-3 leading-relaxed text-zinc-600">{job.body}</p>
                  <ul className="mt-5 space-y-2 border-t border-zinc-200 pt-5 text-sm font-medium text-zinc-800">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-orange-700">
                    See how it works <ArrowRight size={17} className="transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-8 text-zinc-600">
              Different problem?{" "}
              <Link href="/custom-ai-employee" className="font-semibold text-orange-700 underline underline-offset-4">
                We build them for your business
              </Link>
              .
            </p>
          </div>
        </section>

        {followUp ? (
          <section className="py-16 sm:py-24">
            <div className="container mx-auto px-5 sm:px-6">
              <h2 className="max-w-3xl font-display text-3xl font-bold sm:text-5xl">The money is in the quotes nobody called back on.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-300">
                You already drove out and priced the job. This is what keeping after it looks like when somebody never forgets.
              </p>
              <div className="mt-10">
                <WorkflowVisual visual={followUp} />
              </div>
            </div>
          </section>
        ) : null}

        <section className="bg-orange-600 py-16 text-white sm:py-20">
          <div className="container mx-auto px-5 sm:px-6">
            <h2 className="font-display text-3xl font-bold sm:text-5xl">Start with one job.</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                ["Show us the mess", "The inbox, the spreadsheet, the pile of quotes. We pick the one job that costs you the most."],
                ["Watch it work", "We build it and run it on your real paperwork. You check it before it touches a customer."],
                ["Keep it or don't", "If it saves you time and wins you work, add the next job. If not, stop."],
              ].map(([title, body]) => (
                <div key={title} className="border-t-2 border-white/60 pt-5">
                  <h3 className="font-display text-2xl font-bold">{title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-zinc-50 py-16 text-zinc-950 sm:py-24">
          <div className="container mx-auto grid gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
            <h2 className="font-display text-3xl font-bold sm:text-5xl">Straight answers.</h2>
            <div className="divide-y divide-zinc-200 border-y border-zinc-200">
              {HOME_FAQS.map((faq) => (
                <div key={faq.question} className="py-6">
                  <h3 className="text-xl font-bold">{faq.question}</h3>
                  <p className="mt-2 leading-relaxed text-zinc-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-20 text-center sm:py-28">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(255,106,0,0.3),transparent_60%)]" />
          <div className="container relative mx-auto px-5 sm:px-6">
            <h2 className="mx-auto max-w-3xl font-display text-3xl font-bold sm:text-5xl">What is the one job you wish somebody else did?</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-zinc-300">Tell us. We will say if AI can do it, and if it can&apos;t.</p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link className={button} href="/contact">
                Talk to us <ArrowRight size={17} aria-hidden />
              </Link>
              <a href={PRIMARY_PHONE_HREF} className="py-2 font-semibold underline decoration-orange-500 underline-offset-4">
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
