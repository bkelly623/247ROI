import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { MISSED_CALL_TEXT_BACK_PRICING } from "../src/lib/missedCallPricing";
import { CTA_LABEL_NAV, HERO_PRIMARY_CTA_LABEL } from "../src/app/components/cta";

const root = join(import.meta.dirname, "..");

function read(rel: string): string {
  return readFileSync(join(root, rel), "utf8");
}

assert.equal(CTA_LABEL_NAV, "Talk to Brendan");
assert.equal(HERO_PRIMARY_CTA_LABEL, "Talk to Brendan");
assert.match(MISSED_CALL_TEXT_BACK_PRICING.headline, /\$97\/mo/);

const home = read("src/components/HomePage.tsx");
assert.match(home, /Respond to customers faster/);
assert.doesNotMatch(home, /998-7247/);
assert.doesNotMatch(home, /Call the AI demo/i);

const navbar = read("src/components/Navbar.tsx");
assert.doesNotMatch(navbar, /AI Opportunity Audit/);
assert.match(navbar, /Talk to Brendan/);

const nextConfig = read("next.config.ts");
assert.match(nextConfig, /\/audit.*\/ai-opportunity-audit/);
assert.match(nextConfig, /\/hire.*\/ai-opportunity-audit/);

const workflow = read("src/components/WorkflowReviewPage.tsx");
assert.match(workflow, /workflow-review/);
assert.match(workflow, /within one business day/i);

console.log(JSON.stringify({ result: "PASS", test: "phase1-sales-site" }));