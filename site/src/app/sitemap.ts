import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/projects";
import { SITE_URL } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((c) => ({
      url: `${SITE_URL}/work/${c.slug}/`,
      changeFrequency: "monthly" as const,
      priority: c.featured ? 0.8 : 0.6,
    })),
  ];
}
