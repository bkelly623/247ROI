/** Site-wide FAQ for AI search and /faq — plain answers, no invented stats. */

export type FaqItem = { question: string; answer: string };

export const SITE_FAQ: FaqItem[] = [
  {
    question: "What is missed-call text back?",
    answer:
      "Missed-call text back sends a short text to eligible mobile callers when your line rings and you do not answer. The customer can reply by text instead of leaving voicemail, and your team sees the conversation in one place so someone can follow up quickly.",
  },
  {
    question: "How much does missed-call text back cost?",
    answer:
      "After a 30-day free trial, missed-call text back is $97 per month. A bundle at $147 per month adds automatic Google review requests and service reminders on top of text back.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes. Missed-call text back includes a 30-day free trial. We confirm your phone setup and messaging eligibility with you before go-live so you can see real conversations during the trial.",
  },
  {
    question: "How long does setup take?",
    answer:
      "Most trades businesses start with a short call to review forwarding, wording, and who gets alerts. When your carrier and number are compatible, configuration and a test call usually fit within a few business days—not a multi-month IT project.",
  },
  {
    question: "Who is 247ROI for?",
    answer:
      "We work with owner-led service businesses—especially trades such as HVAC, plumbing, roofing, electrical, and similar field teams—who lose leads when calls are missed and who want less repetitive computer work through automation and custom software.",
  },
  {
    question: "Can I keep my existing business phone number?",
    answer:
      "In most cases, yes. Customers keep dialing the number they already know. We check your carrier and forwarding options before you start the trial so texting attaches to the line you already use.",
  },
  {
    question: "What is an AI employee?",
    answer:
      "An AI employee is custom software that handles a defined job inside your business—such as answering calls, following up on leads, drafting estimates support, or updating records—with clear rules, human approval where it matters, and an audit trail. It is built around your workflow, not a generic chatbot widget.",
  },
  {
    question: "What else does 247ROI offer besides missed-call text back?",
    answer:
      "We build AI receptionists, lead follow-up systems, workflow automations, internal dashboards, and custom apps—often called AI employees—so you respond to customers faster and spend less time on repetitive work. See Services on get247roi.com for the full list.",
  },
  {
    question: "Where is 247ROI located?",
    answer:
      "247ROI LLC is based in the Broomall / greater Philadelphia area in Pennsylvania. Brendan Kelly is the owner. For sales questions, call or text the business line at (610) 300-3001 or use the contact form on get247roi.com.",
  },
  {
    question: "How do I get started?",
    answer:
      "Use the contact form on get247roi.com or call (610) 300-3001. Tell us whether you want missed-call text back, an AI receptionist, or help scoping a custom automation. We reply with next steps—no pressure to buy before compatibility is confirmed.",
  },
];

export function faqPageJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}