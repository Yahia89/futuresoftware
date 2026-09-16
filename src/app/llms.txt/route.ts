import { canonicalUrl, siteConfig } from "@/content/company";
import { publicPaths, sitePages } from "@/content/site-pages";

export const dynamic = "force-static";

export function GET() {
  const pages = publicPaths.map((path) => {
    const page = sitePages[path];
    return `- [${page.label}](${canonicalUrl(path)}): ${page.summary}`;
  }).join("\n");

  return new Response(`# ${siteConfig.name}

> ${siteConfig.description}

Future Software LLC builds software products and custom systems. Its work starts with understanding the people, workflows, and operational constraints the software needs to support.

## Core pages

${pages}

## Core capabilities

Custom software and product development; web applications and SaaS; React Native applications for iOS and Android; backend APIs, databases, and cloud infrastructure; systems integration; software modernization; and technical consulting.

## Important facts

- Legal name: ${siteConfig.legalName}.
- Formed in Minnesota, United States, in ${siteConfig.founded}.
- Future Transportation LLC is a sister company and an operating non-emergency medical transportation business.
- The Future Transportation case study describes production software used in daily operations, including dispatch, scheduling, trip management, and driver mobile workflows.
- Contact and project inquiries: ${canonicalUrl("/contact")}.

This file is a discovery supplement. The linked public HTML pages are the authoritative source for current information.
`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
