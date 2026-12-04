import type { MetadataRoute } from "next";
import { stays } from "@/content/stays";
import { siteUrl } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) {
    return [];
  }

  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...stays.map((stay) => ({
      url: `${siteUrl}/stays/${stay.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
