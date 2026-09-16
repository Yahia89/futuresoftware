import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/content/company";
import { publicPaths } from "@/content/site-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  // Add lastModified only when an editorial source records a real content date.
  return publicPaths.map((path) => ({ url: canonicalUrl(path) }));
}
