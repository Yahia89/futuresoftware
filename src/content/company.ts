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
  naics: [
    "541511 — Custom Computer Programming Services",
    "541512 — Computer Systems Design Services",
    "541519 — Other Computer Related Services",
  ],
  certifications: ["SAM.gov Registration In Progress"],
  contractVehicles: ["Direct Prime Delivery", "Subcontracting / Teaming"],
};

export type CaseStudy = {
  slug: string;
  client: string;
  relationship: string;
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
    relationship: "Sister Company / Operating Fleet",
    title: "Operating system & mobile tools built for a live transportation fleet",
    summary:
      "A unified software platform for dispatch, driver workflows, patient trip operations, and mobile tools — engineered and proven in daily production operations by our sister transportation company.",
    industry: "Transportation / NEMT",
    engagement: "End-to-end product & systems engineering",
    platforms: ["Web Console", "iOS", "Android"],
    status: "Active Production",
    services: [
      "Product Development",
      "Mobile Engineering",
      "Web Operations Platform",
      "Backend & Cloud Infrastructure",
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
