import type { MetadataRoute } from "next";
import { insights } from "@/lib/insights";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, priority: 1 },
    { url: `${site.url}/book-a-demo`, lastModified: now, priority: 0.9 },
    ...["about", "approach", "capabilities", "case-studies", "contact"].map((p) => ({ url: `${site.url}/${p}`, lastModified: now, priority: 0.8 })),
    { url: `${site.url}/insights`, lastModified: now, priority: 0.7 },
    ...insights.map((i) => ({ url: `${site.url}/insights/${i.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
