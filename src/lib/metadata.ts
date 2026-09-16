import type { Metadata } from "next";
import { canonicalUrl, siteConfig } from "@/content/company";
import { sitePages, type PublicPath } from "@/content/site-pages";

export function pageMetadata(path: PublicPath): Metadata {
  const page = sitePages[path];
  const absoluteTitle = path === "/" || path === "/about";
  const title = absoluteTitle ? page.title : `${page.title} | ${siteConfig.name}`;
  const caseStudy = path === "/work/future-transportation";
  const image = {
    url: canonicalUrl(caseStudy ? "/brand/future-transportation-social.png" : "/brand/future-software-social.png"),
    width: 1200,
    height: 630,
    alt: caseStudy
      ? "Future Software — the connected operations platform for Future Transportation"
      : "Future Software — software for the systems people actually depend on",
  };

  return {
    title: absoluteTitle ? { absolute: title } : page.title,
    description: page.description,
    alternates: { canonical: canonicalUrl(path) },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: siteConfig.name,
      url: canonicalUrl(path),
      title,
      description: page.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [image],
    },
  };
}
