#!/usr/bin/env node
// Gatekeeper for SEO content. Nothing goes on the site unless it passes.
//   validate <article|page|qa> <file.json>     check one draft
//   install  <article|page|qa> <file.json> [target-slug]   check, copy in, rebuild indexes
//   index                                 rebuild indexes
//   gate                                  scan every built page's visible text for junk
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync, mkdirSync } from "node:fs";
import { join, basename } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const ART = join(ROOT, "src/content/articles");
const FAQ = join(ROOT, "src/content/page-faqs");
const PAGES = join(ROOT, "src/content/pages");
const visualOk = (v) => v?.title && v.caption && v.steps?.length >= 2 && v.steps.length <= 4 && v.steps.every((x) => x.label && x.heading && x.rows?.length && x.rows.every((r) => r.name && r.note));

const JUNK = [
  [/\[\s*(visual|image|photo|insert|placeholder|your |company|name)[^\]]*\]/i, "placeholder in brackets"],
  [/```|\*\*|^#{1,6} |<\/?[a-z]+>/m, "leftover formatting"],
  [/\bTODO\b|\bTBD\b|lorem ipsum|coming soon|\bplaceholder\b/i, "unfinished text"],
  [/connection lost|retry attempt|cursor\.sh|reconnecting to|rate limit/i, "tool error text"],
  [/closing cta|meta title|meta description|focus keyword|supporting article/i, "internal notes"],
  [/\((hub|internal|draft|wip|illustrative)\)/i, "internal notes"],
  [/\{\{|\}\}|\[object Object\]|\bundefined\b|\bNaN\b/, "code showing"],
];
const STYLE = [
  [/human-in-the-loop|guardrails|leverage|seamless|unlock|game.?changer|robust|streamline|audit-friendly/i, "jargon"],
  [/—/, "em dash"],
  [/invented|fabricated|not hype|no hype/i, "talking about our own honesty"],
  [/roofing estimating (service|firm|company)|estimating firm/i, "mention of the estimating firm"],
  [/our clients|we've helped|we have helped|testimonial|guaranteed/i, "claim we can't back up"],
];

const strings = (v) => typeof v === "string" ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === "object" ? Object.values(v).flatMap(strings) : [];

function knownPaths() {
  const s = new Set(["/", "/contact", "/articles"]);
  const app = join(ROOT, "src/app");
  const walk = (d, p) => readdirSync(d).forEach((f) => {
    const full = join(d, f);
    if (statSync(full).isDirectory()) walk(full, f.startsWith("(") ? p : `${p}/${f}`);
    else if (f === "page.tsx") s.add(p || "/");
  });
  walk(app, "");
  const slugs = readFileSync(join(ROOT, "src/lib/articles.ts"), "utf8").matchAll(/^\s*"?slug"?\s*:\s*"([^"]+)"/gm);
  for (const m of slugs) s.add(`/articles/${m[1]}`);
  for (const f of readdirSync(PAGES)) if (f.endsWith(".json")) s.add(`/${basename(f, ".json")}`);
  for (const f of readdirSync(ART)) if (f.endsWith(".json")) s.add(`/articles/${basename(f, ".json")}`);
  for (const m of readFileSync(join(ROOT, "src/lib/aiEmployees.ts"), "utf8").matchAll(/route:\s*"([^"]+)"/g)) s.add(m[1]);
  return s;
}

function validate(kind, file) {
  const errs = [];
  let d;
  try { d = JSON.parse(readFileSync(file, "utf8")); } catch (e) { return { errs: [`not valid JSON: ${e.message}`] }; }
  const need = (c, m) => { if (!c) errs.push(m); };
  const all = strings(d);
  for (const [re, why] of [...JUNK, ...STYLE]) for (const s of all) if (re.test(s)) errs.push(`${why}: "${s.slice(0, 90)}"`);
  if (all.some((s) => !s.trim())) errs.push("empty text");
  const faqOk = (f) => f?.question?.length > 10 && f?.answer?.length > 40;

  if (kind === "qa") {
    need(Array.isArray(d.faqs) && d.faqs.length >= 3 && d.faqs.length <= 7 && d.faqs.every(faqOk), "needs 3 to 7 full question/answer pairs");
  } else if (kind === "page") {
    need(/^[a-z0-9-]{8,80}$/.test(d.slug ?? ""), "bad slug");
    need(d.title?.length >= 20 && d.title.length <= 65, `title length ${d.title?.length} (20-65)`);
    need(d.description?.length >= 90 && d.description.length <= 160, `description length ${d.description?.length} (90-160)`);
    for (const k of ["eyebrow", "headline", "subheadline", "primaryKeyword"]) need(typeof d[k] === "string" && d[k], `missing ${k}`);
    for (const [k, n] of [["relatedKeywords", 3], ["buyerProblems", 4], ["systemBuilds", 4], ["roiPoints", 3], ["faqs", 3]]) need(d[k]?.length >= n, `needs ${n}+ ${k}`);
    need(d.faqs?.every(faqOk), "FAQ answers too thin");
    need(d.exampleWorkflows?.length && d.exampleWorkflows.every(visualOk), "needs a finished example drawing");
    const known = knownPaths();
    for (const l of d.relatedPageSlugs ?? []) need(known.has(`/${l}`), `broken link /${l}`);
  } else {
    need(d.target === undefined || knownPaths().has(d.target), `bad target ${d.target}`);
    need(!d.target || JSON.stringify(d.sections).includes(`](${d.target})`), `must link to ${d.target} in the text`);
    need(/^[a-z0-9-]{8,80}$/.test(d.slug ?? ""), "bad slug");
    need(d.title?.length >= 20 && d.title.length <= 75, `title length ${d.title?.length} (20-75)`);
    need(d.description?.length >= 90 && d.description.length <= 160, `description length ${d.description?.length} (90-160)`);
    for (const k of ["eyebrow", "primaryKeyword", "buyer", "readTime", "publishedAt", "updatedAt", "summary"]) need(typeof d[k] === "string" && d[k], `missing ${k}`);
    need(Array.isArray(d.secondaryKeywords) && d.secondaryKeywords.length, "missing secondaryKeywords");
    need(d.keyTakeaways?.length >= 3, "needs 3 takeaways");
    need(d.sections?.length >= 4, "needs 4+ sections");
    need(d.sections?.every((s) => s.heading && s.body?.length), "every section needs a heading and body");
    need(d.sections?.some((s) => /ROI|worth it|pay for itself|pays? off/i.test(s.heading)), "needs an ROI section");
    need(d.sections?.some((s) => s.visual), "needs at least one finished visual");
    for (const s of d.sections ?? []) {
      if (s.table) need(s.table.head?.length && s.table.rows?.every((r) => r.length === s.table.head.length), `table shape in "${s.heading}"`);
      if (s.visual) need(visualOk(s.visual), `visual incomplete in "${s.heading}"`);
    }
    need(d.faqs?.length >= 3 && d.faqs.every(faqOk), "needs 3 full FAQs");
    need(d.relatedLinks?.length >= 2, "needs related links");
    if (d.image) need(d.image.alt && existsSync(join(ROOT, "public", d.image.src)), "image file missing");
    const words = strings(d.sections).join(" ").split(/\s+/).length;
    need(words >= 450, `too short (${words} words)`);
    const known = knownPaths();
    const links = [...JSON.stringify(d).matchAll(/\]\((\/[^)]*)\)/g)].map((m) => m[1]).concat((d.relatedLinks ?? []).map((l) => l.href));
    for (const l of links) need(known.has(l) || l === `/articles/${d.slug}`, `broken link ${l}`);
  }
  return { errs, d };
}

function index() {
  for (const [dir, name] of [[ART, "EXTRA_ARTICLES"], [FAQ, "EXTRA_FAQS"], [PAGES, "EXTRA_PAGES"]]) {
    const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
    const imports = files.map((f, i) => `import a${i} from "./${f}";`).join("\n");
    const body = name !== "EXTRA_FAQS"
      ? `export const ${name}: unknown[] = [${files.map((_, i) => `a${i}`).join(", ")}];`
      : `export const ${name}: Record<string, { faqs: { question: string; answer: string }[] }> = {${files.map((f, i) => `"${basename(f, ".json")}": a${i}`).join(", ")}};`;
    writeFileSync(join(dir, "index.ts"), `// Generated by scripts/seo-content.mjs. Do not edit.\n${imports}\n\n${body}\n`);
  }
}

function gate() {
  const out = join(ROOT, ".next/server/app");
  const bad = []; let n = 0;
  const walk = (d) => readdirSync(d).forEach((f) => {
    const p = join(d, f);
    if (statSync(p).isDirectory()) return walk(p);
    if (!f.endsWith(".html")) return;
    n++;
    const text = readFileSync(p, "utf8").replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
    for (const [re, why] of JUNK) { const m = text.match(re); if (m) bad.push(`${p.slice(out.length)}: ${why}: "${text.slice(Math.max(0, m.index - 30), m.index + 60).replace(/\s+/g, " ")}"`); }
  });
  walk(out);
  if (!n) bad.push("no built pages found");
  return { bad, n };
}

const [cmd, kind, file, target] = process.argv.slice(2);
if (cmd === "index") { index(); console.log("indexes rebuilt"); }
else if (cmd === "gate") {
  const { bad, n } = gate();
  if (bad.length) { console.error(`GATE FAILED\n${bad.join("\n")}`); process.exit(1); }
  console.log(`GATE PASS: ${n} pages clean`);
} else if (cmd === "validate" || cmd === "install") {
  const { errs, d } = validate(kind, file);
  if (errs.length) { console.error([...new Set(errs)].join("\n")); process.exit(1); }
  if (cmd === "install") {
    const slug = kind === "qa" ? target : d.slug;
    if (!slug) { console.error("missing target slug"); process.exit(1); }
    writeFileSync(join(kind === "qa" ? FAQ : kind === "page" ? PAGES : ART, `${slug}.json`), JSON.stringify(d, null, 2) + "\n");
    if (kind === "page") {
      const dir = join(ROOT, "src/app", slug);
      const tpl = readFileSync(join(ROOT, "src/app/ai-quote-follow-up/page.tsx"), "utf8").replaceAll("ai-quote-follow-up", slug);
      if (!existsSync(dir)) { mkdirSync(dir); writeFileSync(join(dir, "page.tsx"), tpl); }
    }
    index();
  }
  console.log(`OK ${kind === "qa" ? target ?? "" : d.slug}`);
} else { console.error("usage: seo-content.mjs validate|install|index|gate"); process.exit(2); }
