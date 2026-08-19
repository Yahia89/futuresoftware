export const company = {
  name: "Future Software",
  legalName: "Future Software LLC",
  location: "Minnesota",
  description:
    "Future Software designs and engineers web, mobile, and operational software for organizations solving real-world problems.",
  tagline: "Software for the systems people actually depend on.",
  url: "https://futuresoftware.dev",
} as const;

export const navigation = {
  main: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Capabilities", href: "/capabilities" },
    { label: "About", href: "/about" },
  ],
  cta: { label: "Start a project", href: "/contact" },
} as const;

export const procurement = {
  uei: null as string | null,
  cage: null as string | null,
  naics: [] as string[],
  certifications: [] as string[],
  contractVehicles: [] as string[],
};

export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  industry: string;
  engagement: string;
  platforms: string[];
  status: string;
  services: string[];
  year?: string;
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "future-transportation",
    client: "Future Transportation LLC",
    title: "Transportation operations software built for production",
    summary:
      "A connected software platform for dispatch, driver workflows, trip operations, and mobile tools — designed, deployed, and used in production by an operating transportation provider.",
    industry: "Transportation / NEMT",
    engagement: "Product engineering",
    platforms: ["Web", "iOS", "Android"],
    status: "Production",
    services: [
      "Product Development",
      "Mobile Development",
      "Web Applications",
      "Backend & Infrastructure",
    ],
    featured: true,
  },
];

export const services = [
  {
    id: "product-development",
    title: "Product Development",
    summary: "From concept and architecture through production deployment.",
    details: [
      "Product architecture",
      "Prototypes & MVPs",
      "Production systems",
      "Ongoing iteration",
    ],
  },
  {
    id: "mobile-development",
    title: "Mobile Development",
    summary: "Native-quality iOS and Android experiences.",
    details: [
      "React Native",
      "iOS & Android",
      "Native integrations",
      "Notifications & location",
      "Store deployment",
    ],
  },
  {
    id: "web-applications",
    title: "Web Applications",
    summary: "Fast, durable web applications and internal systems.",
    details: [
      "Operational dashboards",
      "SaaS platforms",
      "Admin systems",
      "Customer-facing applications",
    ],
  },
  {
    id: "backend-infrastructure",
    title: "Backend & Infrastructure",
    summary: "Backends, APIs, cloud infrastructure, and workflows.",
    details: [
      "APIs & databases",
      "Authentication",
      "Integrations",
      "Cloud infrastructure",
      "Event-driven systems",
    ],
  },
  {
    id: "software-modernization",
    title: "Software Modernization",
    summary:
      "Replacing fragile manual processes with thoughtfully designed software.",
    details: [
      "Manual workflow replacement",
      "Legacy interface modernization",
      "Mobile enablement",
      "System integration",
    ],
  },
  {
    id: "consulting",
    title: "Consulting",
    summary: "Architecture, strategy, and product engineering support.",
    details: [
      "Architecture reviews",
      "Technical strategy",
      "Feasibility studies",
      "Modernization planning",
    ],
  },
] as const;

export const capabilities = [
  "Custom software engineering",
  "Web application development",
  "Mobile application development",
  "Systems integration",
  "APIs & backend platforms",
  "Cloud-enabled systems",
  "Operational software",
  "Software modernization",
  "Technical consulting",
] as const;

export const engagementModels = [
  {
    title: "Project Delivery",
    description: "Defined scope, clear milestones, delivered on schedule.",
  },
  {
    title: "Product Development",
    description:
      "Long-term partnership to build and evolve your software product.",
  },
  {
    title: "Consulting",
    description:
      "Architecture reviews, technical strategy, and implementation planning.",
  },
  {
    title: "Subcontracting",
    description: "Technical delivery support for prime contractors and teams.",
  },
] as const;
