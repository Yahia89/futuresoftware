import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/content/company";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    // Preserve the existing all-crawler policy, including training crawlers.
    // Search crawlers inherit this allow rule.
    sitemap: canonicalUrl("/sitemap.xml"),
  };
}
