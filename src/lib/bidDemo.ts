import { SITE_URL } from "@/lib/site";

/** Tells Google and AI search what the demo video shows. */
export function bidDemoJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "AI employee levels four electrical quotes in 58 seconds",
    description:
      "Screen recording of a 247ROI AI employee reading four electrical quotes for a made-up medical office job. It finds missing scope, exclusions on page two and a math error, then writes the emails to the subs.",
    thumbnailUrl: `${SITE_URL}/demo/bid-leveling-demo.webp`,
    contentUrl: `${SITE_URL}/demo/bid-leveling-demo.mp4`,
    uploadDate: "2026-12-31T18:00:00-05:00",
    publisher: { "@type": "Organization", name: "247ROI", url: SITE_URL },
  };
}
