import type { MetadataRoute } from "next";
import { pages, site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return Object.values(pages).flatMap((p) => {
    const path = p ? `/${p}` : "";
    return ["en"].map((l) => ({
      url: `${site.url}/${l}${path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p ? 0.8 : 1,
    }));
  });
}
