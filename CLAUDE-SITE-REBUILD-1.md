# 247ROI website — phase 1: one coherent, dependable sales site

Owner direction (B): one coherent 247ROI website — not a text-back-only site and not a collection of unverified demos. Showcase the broader business, but every advertised action must be dependable. Premium look (see ~/247roi-shared/WEBSITE-BLUEPRINT.md: hero must "wow", bright, legible, no muddy color casts, business name visible, mobile first). Brand colors stay orange + black.

Restrictions: work only in ~/247roi-site (Next.js). No deploy. Do not delete API routes, Supabase code, portal/payment/onboarding/consent/terms/privacy pages. Keep useful search pages; retired URLs get permanent redirects (next.config) instead of 404s. No invented testimonials, client logos, results, stats or reviews. 90 min max, 3 attempts per problem. `npm run build` and existing tests must pass; add tests for the new behavior where the repo has a pattern. Commit in logical commits. Then ~/claude-mcp/tg.sh "Cursor finished 247ROI site phase 1. Claude reviewing."

## Verified status of customer-facing actions (Claude tested live, Dec 14)
- Contact form (/api/contact): WORKS end to end (saves + Telegram notification). Keep; make it the main conversion path.
- AI phone demo (610) 998-7247: answers, conversation quality unverified. On desktop the tel: link does nothing. => Remove it as a promoted/primary button everywhere. Keep at most one low-key mention on the AI receptionist page: "Hear a sample: (610) 998-7247" shown as text + tel link, and on desktop also show the number large (no dead button).
- AI Opportunity Audit (/ai-opportunity-audit, /audit, /hire): BROKEN (website scan submits nothing; operations chat repeats the same question and never produces a plan). => Remove every "Start AI Opportunity Audit" button/nav item/footer link/upsell block site-wide. Replace /ai-opportunity-audit with a simple "Workflow review with Brendan" page: one question "What repetitive task or customer follow-up problem would you like to improve?" (textarea) + name + phone + optional email -> posts to the existing /api/contact with offer=workflow-review, success state "Brendan will text or call you within one business day." Keep the old audit components in the code (unlinked) for a later rebuild; redirect /audit and /hire to /ai-opportunity-audit.
- Chat bubble (/api/chat): works technically but answers vaguely ("costs vary"), and pushes the broken audit. => Update its system prompt/knowledge: never mention the audit; route to "Talk to Brendan" (/contact) or call/text (610) 300-3001; state real offers and prices below when asked; keep answers short and plain.
- Missed-call calculator: works, but defaults (7 missed/day, $97 job) produce "$535,500/yr" which reads as hype. => Defaults: 3 missed calls/week... use: missed calls per week = 5, close rate = 30%, average job value = $350; show monthly estimate first, yearly second, with a one-line "your numbers, your estimate" note. CTA under result: "Talk to Brendan about recovering these calls".
- Homepage stepper + /demo dashboard: illustrative. Label once, quietly ("Example"), not with repeated disclaimers.
- Client login (portal.get247roi.com): works. Keep in nav.
- (610) 300-3001: business line; keep as the call/text number. Do NOT promote it as a live text-back demo yet (it currently runs a towing test persona).

## Positioning + structure
- Main message (hero): "Respond to customers faster. Spend less time on repetitive work." Subline: "Practical automation, custom software and AI built around your business." Primary CTA: "Talk to Brendan" (/contact). Secondary: "See how it works" (anchor to the service groups / how-it-works).
- Hero must look premium: strong visual (e.g. a clean phone mockup showing a real missed-call text-back exchange + a portal lead card, or a bright photo of a trades owner on the job). Bright, legible, no clutter.
- Homepage organized around two service groups, each with short cards linking to their pages:
  1. Get more from incoming inquiries: Missed-call text-back (/missed-call-text-back), AI receptionist (/ai-employees/ai-receptionist), Lead follow-up (/ai-lead-response-system), Booking & review requests (where supported; link to text-back page section).
  2. Make the business easier to run: Workflow automation & integrations (/workflow-automation-consultant), Dashboards & client portals (/custom-business-dashboard), Custom software & AI assistants (/internal-tools-for-small-business or /ai-agents-for-business).
- Carry the same two groups through /services, the nav and the footer.
- ONE navigation and ONE footer component used on every page (today the homepage and inner pages have different navs). Nav: Services (dropdown or page with the two groups), Missed-call text-back, AI receptionist, Custom software, About, Client login, phone (610) 300-3001, button "Talk to Brendan".
- Footer: the two service groups, company links, contact identity: 247ROI LLC, (610) 300-3001, brendan@get247roi.com, Broomall/Philadelphia area (no street address), Privacy, Terms.
- Remove outdated offers, duplicate explanations and competing buttons. One primary CTA per section.

## Missed-call text-back landing page (/missed-call-text-back) — the page cold-call/email traffic lands on
Sections: what happens when someone calls (missed call -> instant text in under a minute) · what the customer receives (realistic sample thread) · what the owner sees and does next (portal lead card, alert, one-tap reply/call back) · walkthrough (3-4 annotated steps with screenshots-style mockups; no fake data claims) · guided setup + compatibility check (we handle number setup/registration; works with most business lines; we check your carrier/phone setup on a quick call) · pricing: "30-day free trial, then $97/mo. $147/mo with automatic Google review requests + service reminders." (render from one config object so it's easy to change; mark in code `// PRICES: confirm with B before release`) · FAQ (forwarding, keeps my number?, contracts: none, cancel anytime) · one clear next step "Start your free trial — talk to Brendan" -> /contact?offer=missed-call-text-back. No audit pitches on this page.

## Release gate (do not deploy; Claude will test)
Every promoted button must either work end to end or be removed. List in your final message every CTA/button on the site and where it goes.
