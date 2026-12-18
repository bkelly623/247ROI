# SEO-1 result

Completed per `CLAUDE-SEO-1.md` in `~/247roi-site` and `~/seo-employee`.

## Part A — technical SEO (247roi-site)

| Item | Status |
| --- | --- |
| Unique title, meta description, canonical, Open Graph on public pages | Enhanced home `/`, new `/faq`; Service pages gained OG/twitter where missing. Root layout defaults updated for trades positioning. |
| `sitemap.xml` / `robots.ts` | `/faq` added to indexable sitemap paths; robots still disallow `/api/`, `/dashboard/`, etc. |
| JSON-LD Organization + LocalBusiness (ProfessionalService) | `ProfessionalService` + `LocalBusiness` block added on root layout; Organization + WebSite retained. |
| Service schema on service pages | `src/lib/serviceSchema.ts`; wired on missed-call text back, services, AI employees, plumbing, HVAC. SEO landing pages already use `seoPageJsonLd` Service + FAQ. |
| FAQ page (8–10 Q&As) | `/faq` — 10 plain-language Q&As + FAQPage schema; topics include text back, pricing ($97 / $147), trial, setup, audience, number porting, AI employee. |
| H1, alt text, internal links | FAQ + missed-call page link cluster to plumbing, HVAC, AI employees, services, contact; FAQ linked from footer. |
| `npm run build` | Run at commit time (see below). |

### Issues not fully fixed

- **Per-page OG/twitter on every indexable URL** — Many article, transcript, and SEO landing routes inherit layout defaults; only primary service paths and FAQ were tightened this pass.
- **Service JSON-LD on every trade landing** — Roofing follow-up, estimator, and calculator pages do not yet emit dedicated Service blocks (SEO landings already have Service via `seoPageJsonLd`).
- **Street-level address in LocalBusiness** — Only city/region published (Broomall, PA); no public street address in repo to cite.
- **Google Search Console / GBP** — No API access; documented as TODOs in `~/seo-employee/weekly.sh`.
- **Deploy** — Intentionally not deployed per task scope; live `curl` checks in `weekly.sh` hit production URL.

## Part B — keyword map

`~/seo-employee/keywords.md` — 36 target queries in 5 groups; **5** marked `missing` (electrical/roofing/tree receptionist pages, tree-service website, contractor website lead capture).

## Part C — SEO employee scaffold

- `~/seo-employee/weekly.sh` — `--dry-run` tested once (no Telegram).
- `README.md`, `log.md`, `drafts/` created.
- TODO hooks for Search Console and Google Business Profile in `weekly.sh`.

## Tests

- `node scripts/seo-foundation.test.ts` — updated for `/faq` canonical + sitemap list.
- `npx tsx scripts/phase1-sales-site.test.ts`
- `npm run build`

## Commits

247roi-site changes committed on branch `leonardo/client-login` (SEO-1 scope only in site repo).