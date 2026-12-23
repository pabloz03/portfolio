import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { caseStudies } from "@/lib/portfolioData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_CONFIG.url, priority: 1 },
    { url: `${SITE_CONFIG.url}/about`, priority: 0.8 },
    ...caseStudies.map((c) => ({ url: `${SITE_CONFIG.url}/case-study/${c.slug}`, priority: 0.7 })),
  ];
}
