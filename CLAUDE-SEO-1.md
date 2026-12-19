# SEO-1 — 247ROI SEO foundation + SEO employee scaffold

Work only in ~/247roi-site and ~/seo-employee (create it). No deploy, no git push, no external posting, no real API calls needing keys. 60 min max, 3 attempts per problem; if blocked, write it up in SEO-1-RESULT.md and move on. `npm run build` and existing tests must pass. Commit ~/247roi-site. When done: ~/claude-mcp/tg.sh "Cursor finished SEO-1 (247ROI SEO foundation). Claude reviewing."

Context: 247ROI (get247roi.com) sells to trades businesses: missed-call text-back ($97/mo, $147 with reviews + service reminders, 30-day free trial), AI receptionist, websites, and custom automation ("AI employees"). Owner Brendan Kelly, Broomall PA; business line (610) 300-3001. Main message: "Respond to customers faster. Spend less time on repetitive work." Never invent testimonials, client counts or stats.

## Part A — technical SEO on the site (Next.js in ~/247roi-site)
1. Unique title (<60 chars) + meta description (<155) + canonical + og tags on every page.
2. sitemap.xml and robots.txt (Next metadata routes), excluding API/private routes.
3. JSON-LD: Organization + LocalBusiness (ProfessionalService) on home; Service schema on each service page; FAQPage on an FAQ.
4. An FAQ section/page (8-10 Q&As) written plainly so AI search can quote it: what missed-call text-back is, cost, trial, setup time, who it's for, whether they keep their number, what an AI employee is.
5. One H1 per page, descriptive alt text, internal links between service pages.
6. List any issues you could not fix in the result file.

## Part B — keyword map
~/seo-employee/keywords.md: 25-40 target searches grouped by service (e.g. "missed call text back for contractors", "AI receptionist for plumbers", "website for tree service"), each mapped to an existing or proposed page. Mark which pages are missing.

## Part C — SEO employee scaffold (~/seo-employee)
A script `weekly.sh` + README designed to run from cron once a week (do NOT install the cron). Each run should:
- pick the next missing page from keywords.md and draft it as a markdown file in ~/seo-employee/drafts/ (via `cursor-agent -p`), never publish;
- run a basic on-page check of the live site (title/meta/h1/status codes via curl) and log problems;
- append a dated entry to ~/seo-employee/log.md (what it did);
- send a 3-line summary via ~/claude-mcp/tg.sh.
Leave clear TODO hooks for Search Console + Google Business Profile (access not granted yet). Include a `--dry-run` flag and test it once with --dry-run (no tg message in dry run).

Write SEO-1-RESULT.md in ~/247roi-site summarizing changes.
