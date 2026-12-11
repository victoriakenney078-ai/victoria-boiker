import { artworks } from "@/data/artworks";
import { absoluteSiteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

function siteUrl(pathname: string) {
  return absoluteSiteUrl(pathname) ?? pathname;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: siteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...artworks.map((work) => ({
      url: siteUrl(`/works/${work.id}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}