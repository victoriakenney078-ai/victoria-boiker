import { absoluteSiteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const sitemap = absoluteSiteUrl("/sitemap.xml");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/desk", "/api/"],
    },
    ...(sitemap ? { sitemap } : {}),
  };
}