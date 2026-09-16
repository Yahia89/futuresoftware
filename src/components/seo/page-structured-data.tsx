import { canonicalUrl, caseStudies, siteConfig } from "@/content/company";
import { sitePages, type PublicPath } from "@/content/site-pages";

export function PageStructuredData({ path }: { path: PublicPath }) {
  const organizationId = canonicalUrl("/#organization");
  const graph: Record<string, unknown>[] = [];

  if (path === "/") {
    graph.push(
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: canonicalUrl(),
        description: siteConfig.description,
        foundingDate: String(siteConfig.founded),
        foundingLocation: { "@type": "Place", name: "Minnesota, United States" },
        logo: { "@type": "ImageObject", url: canonicalUrl("/brand/future-software-mark.png"), width: 512, height: 512 },
      },
      {
        "@type": "WebSite",
        "@id": canonicalUrl("/#website"),
        url: canonicalUrl(),
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en-US",
        publisher: { "@id": organizationId },
      },
    );
  } else {
    const hierarchy: PublicPath[] = path === "/work/future-transportation" ? ["/", "/work", path] : ["/", path];
    graph.push({
      "@type": "BreadcrumbList",
      "@id": canonicalUrl(`${path}#breadcrumb`),
      itemListElement: hierarchy.map((item, index) => ({
        "@type": "ListItem", position: index + 1, name: sitePages[item].label, item: canonicalUrl(item),
      })),
    });
  }

  if (path === "/work/future-transportation") {
    const study = caseStudies[0];
    graph.push({
      "@type": "CreativeWork",
      "@id": canonicalUrl(`${path}#case-study`),
      url: canonicalUrl(path),
      name: study.title,
      description: study.summary,
      genre: "Software engineering case study",
      inLanguage: "en-US",
      creator: { "@type": "Organization", "@id": organizationId, name: siteConfig.name },
      about: { "@type": "Organization", name: study.client },
      image: canonicalUrl("/brand/future-transportation-social.png"),
    });
  }

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{
      __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
    }} />
  );
}
