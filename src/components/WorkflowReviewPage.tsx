"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getInquiryAttribution, trackSiteEvent } from "@/lib/analytics/client";
import { PRIMARY_PHONE_DISPLAY, PRIMARY_PHONE_HREF } from "@/app/components/cta";

const field =
  "min-h-12 w-full rounded-lg border border-zinc-300 bg-white p-3 text-base text-zinc-900 placeholder:text-zinc-500 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/30";

export default function WorkflowReviewPage() {
  const [problem, setProblem] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const submissionId = useRef("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    setError("");
    setBusy(true);
    if (!submissionId.current) submissionId.current = crypto.randomUUID();
    const attribution = getInquiryAttribution();
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(55000),
        body: JSON.stringify({
          submissionId: submissionId.current,
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          message: problem.trim(),
          topic: "workflow-review",
          smsConsent: false,
          website: new FormData(form).get("website") || "",
          source: ["workflow-review", attribution.source].filter(Boolean).join(" | ").slice(0, 200),
          campaign: (attribution.campaign || "").slice(0, 200),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.ok !== true || data.saved !== true || !data.reference) {
        throw new Error(data.error || "We could not confirm receipt. Please try again or call (610) 300-3001.");
      }
      setReference(data.reference);
      trackSiteEvent({ eventName: "inquiry_saved", source: "workflow-review", metadata: { reference: data.reference } });
    } catch (err) {
      setError(
        err instanceof Error && err.name !== "TimeoutError"
          ? err.message
          : "We could not confirm receipt. Your message is still here. Retry or call (610) 300-3001.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950">
      <Navbar />
      <main className="container mx-auto max-w-2xl px-5 pb-20 pt-32 sm:px-6 sm:pt-40">
        <p className="text-sm font-semibold uppercase tracking-wider text-orange-700">Workflow review with Brendan</p>
        <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
          Tell us what you want to improve first.
        </h1>
        <p className="mt-5 leading-relaxed text-zinc-600">
          One short note is enough. Brendan will review it and follow up by text or phone—no automated audit or chatbot
          required.
        </p>

        {reference ? (
          <div role="status" className="mt-10 rounded-3xl border border-orange-200 bg-orange-50 p-7">
            <h2 className="font-display text-2xl font-bold">You&apos;re on the list.</h2>
            <p className="mt-4 leading-relaxed text-zinc-700">
              Brendan will text or call you within one business day.
            </p>
            <p className="mt-4 text-sm text-zinc-600">
              Need to reach us sooner?{" "}
              <a href={PRIMARY_PHONE_HREF} className="font-semibold text-orange-800 underline">
                {PRIMARY_PHONE_DISPLAY}
              </a>
            </p>
            <p className="mt-5 break-all text-xs text-zinc-500">Reference: {reference}</p>
          </div>
        ) : (
          <form onSubmit={submit} className="relative mt-10 space-y-4 rounded-3xl border border-zinc-200 bg-white p-6 sm:p-8">
            <div className="absolute -left-[10000px]" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <div>
              <label htmlFor="workflow-problem" className="mb-1 block text-sm font-medium">
                What repetitive task or customer follow-up problem would you like to improve?
              </label>
              <textarea
                id="workflow-problem"
                name="problem"
                className={`${field} min-h-32 resize-y`}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                minLength={5}
                maxLength={1800}
                required
              />
            </div>
            <div>
              <label htmlFor="workflow-name" className="mb-1 block text-sm font-medium">
                Name
              </label>
              <input
                id="workflow-name"
                name="name"
                autoComplete="name"
                className={field}
                value={name}
                onChange={(e) => setName(e.target.value)}
                minLength={2}
                maxLength={120}
                required
              />
            </div>
            <div>
              <label htmlFor="workflow-phone" className="mb-1 block text-sm font-medium">
                Phone
              </label>
              <input
                id="workflow-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                className={field}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={30}
                required
              />
            </div>
            <div>
              <label htmlFor="workflow-email" className="mb-1 block text-sm font-medium">
                Email <span className="text-zinc-500">(optional)</span>
              </label>
              <input
                id="workflow-email"
                name="email"
                type="email"
                autoComplete="email"
                className={field}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={254}
              />
            </div>
            {error ? (
              <p role="alert" className="text-sm font-medium text-red-700">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={busy}
              className="min-h-12 w-full rounded-full bg-orange-700 px-6 py-3 font-semibold text-white hover:bg-orange-800 disabled:opacity-50"
            >
              {busy ? "Sending…" : "Send to Brendan"}
            </button>
            <p className="text-center text-sm text-zinc-600">
              Prefer the full contact form? <Link href="/contact" className="font-semibold text-orange-800 underline">Talk to Brendan</Link>
            </p>
          </form>
        )}
      </main>
      <Footer />
    </div>
  );
}