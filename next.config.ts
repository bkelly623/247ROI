import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/audit", destination: "/ai-opportunity-audit", permanent: true },
      { source: "/hire", destination: "/ai-opportunity-audit", permanent: true },
      { source: "/transcripts/welcome", destination: "/transcripts", permanent: true },
      { source: "/brendan-kelly", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;