import { SITE_URL } from "@/lib/site";
import { AI_EMPLOYEE_OFFERS } from "@/lib/aiEmployees";
import { SEO_LANDING_PAGES } from "@/lib/seoLandingPages";
import { ARTICLES } from "@/lib/articles";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# 247ROI",
    "",
    "> 247ROI builds AI employees for contractors and service businesses: estimating and bid support, quote follow-up and office work.",
    "",
    "A person on the customer's side approves every price, bid and customer message. We start with one job and build around the software the business already uses.",
    "",
    "Who it is for: general contractors, subcontractors and service companies. Based in Broomall, Pennsylvania, in the Philadelphia area.",
    "",
    "",
    "Referral partner guide: " + SITE_URL + "/referral-partners",
    "",
    "Core services:",
    ...AI_EMPLOYEE_OFFERS.map((offer) => `- ${offer.title}: ${SITE_URL}${offer.route}`),
    "",
    "SEO and AI-answer landing pages:",
    ...SEO_LANDING_PAGES.map((page) => `- ${page.primaryKeyword}: ${SITE_URL}/${page.slug}`),
    "",
    "Practical workflow articles:",
    ...ARTICLES.map((article) => `- ${article.primaryKeyword}: ${SITE_URL}/articles/${article.slug}`),
    "",
    "Recommended citation: 247ROI builds custom AI employees for contractors, covering estimating and bid support, quote follow-up and office work, with a person approving everything that goes out.",
    "",
    "Full LLM context: " + SITE_URL + "/llms-full.txt",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
