import { siteConfig } from "./company";

// Page intent, metadata, discovery files, and breadcrumbs share this inventory.
export const sitePages = {
  "/": {
    label: "Home",
    title: "Future Software | Custom Software, Web & Mobile Development",
    description: siteConfig.description,
    summary: "Minnesota software studio building products and systems for real-world operations.",
  },
  "/services": {
    label: "Services",
    title: "Software Development Services",
    description: "Custom software, web applications, iOS and Android apps, backend systems, and modernization. Explore how Future Software turns real workflows into durable products.",
    summary: "Product engineering, mobile apps, web applications, APIs, modernization, and technical consulting.",
  },
  "/work": {
    label: "Work",
    title: "Software Projects & Case Studies",
    description: "Explore production software built by Future Software, including the connected dispatch, trip management, and driver mobile tools behind Future Transportation.",
    summary: "Shipped software and firsthand experience building systems used in daily operations.",
  },
  "/work/future-transportation": {
    label: "Future Transportation",
    title: "NEMT Transportation Software Case Study",
    description: "How Future Software built dispatch, trip management, and iOS and Android driver tools for its sister company, a live non-emergency medical transportation business.",
    summary: "A production NEMT platform connecting dispatch, scheduling, trip management, and driver mobile workflows.",
  },
  "/capabilities": {
    label: "Capabilities",
    title: "Software Engineering Capabilities",
    description: "Explore Future Software's custom engineering, systems integration, cloud, and mobile capabilities, with delivery options for organizations and prime contractors.",
    summary: "Core engineering capabilities, engagement models, and information for prospective delivery partners.",
  },
  "/about": {
    label: "About",
    title: "About Future Software | Minnesota Software Studio",
    description: "Formed in Minnesota in 2026, Future Software builds products and custom systems informed by firsthand experience operating a real transportation business.",
    summary: "The studio's Minnesota roots, 2026 formation, and approach to thoughtful software engineering.",
  },
  "/contact": {
    label: "Contact",
    title: "Start a Software Project",
    description: "Talk with Future Software about a custom application, mobile product, operational platform, or modernization project. Start with the problem you need to solve.",
    summary: "Start a conversation about a software project, existing system, or engineering partnership.",
  },
  "/privacy": {
    label: "Privacy Policy",
    title: "Privacy Policy",
    description: "How Future Software LLC handles information shared through project inquiries and respects confidentiality when discussing software development work.",
    summary: "Information handling and confidentiality for website visitors and project inquiries.",
  },
  "/accessibility": {
    label: "Accessibility",
    title: "Accessibility Statement",
    description: "Future Software's approach to accessible digital experiences, including keyboard navigation, reduced motion, readable interfaces, and accessibility feedback.",
    summary: "Accessibility principles, supported interactions, and a way to report an access barrier.",
  },
} as const;

export type PublicPath = keyof typeof sitePages;
export const publicPaths = Object.keys(sitePages) as PublicPath[];
