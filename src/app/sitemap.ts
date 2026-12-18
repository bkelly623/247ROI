import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getTranscriptsIndex } from "@/lib/transcripts";
import { AI_EMPLOYEE_OFFERS } from "@/lib/aiEmployees";
import { ARTICLE_PATHS } from "@/lib/articles";
import { SEO_LANDING_PAGE_PATHS } from "@/lib/seoLandingPages";

const INDEXABLE_PATHS = [
  "/",
  "/ai-opportunity-audit",
  "/services",
  "/ai-employees",
  "/demo",
  "/contact",
  "/articles",
  "/about",
  "/brendan-kelly",
  "/referral-partners",
  "/missed-call-calculator",
  "/missed-call-text-back",
  "/llms.txt",
  "/llms-full.txt",
  "/plumbing-ai-receptionist",
  "/hvac-ai-receptionist",
  "/roofing-estimate-follow-up",
  "/ai-estimator",
  "/ai-follow-up-agent",
  "/contractor-bid-assistant",
  "/privacy-policy",
  "/terms-of-service",
  "/consent",
  "/guarantee",
  "/transcripts",
  "/faq",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrls = INDEXABLE_PATHS.map((p) => ({
    url: `${SITE_URL}${p}`,
  }));

  const aiEmployeeUrls = AI_EMPLOYEE_OFFERS.map((offer) => ({
    url: `${SITE_URL}${offer.route}`,
  }));

  const seoLandingUrls = SEO_LANDING_PAGE_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  const articleUrls = ARTICLE_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  const transcripts = await getTranscriptsIndex();
  const transcriptUrls = transcripts.map((t) => ({
    url: `${SITE_URL}/transcripts/${t.slug}`,
  }));

  return [...baseUrls, ...aiEmployeeUrls, ...seoLandingUrls, ...articleUrls, ...transcriptUrls];
}
