import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkArrow } from "@/components/ui/button";

const serviceIds = ["product-development", "web-applications", "mobile-development", "backend-infrastructure", "software-modernization", "consulting"];

const serviceAreas = [
  {
    title: "Product Engineering",
    description:
      "From concept and architecture through production deployment.",
  },
  {
    title: "Web Platforms",
    description: "Fast, durable web applications and internal systems.",
  },
  {
    title: "Mobile",
    description: "Native-quality iOS and Android experiences.",
  },
  {
    title: "Systems & Integrations",
    description: "Backends, APIs, cloud infrastructure, and workflows.",
  },
  {
    title: "Modernization",
    description:
      "Replacing fragile manual processes with thoughtfully designed software.",
  },
  {
    title: "Technical Consulting",
    description:
      "Architecture, strategy, implementation planning, and product engineering support.",
  },
];

export function ServicesPreview() {
  return (
    <section className="py-[var(--space-section)] bg-[var(--surface)] relative overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="What we build"
          title="From system architecture to the final interaction."
          description="We work across product strategy, design engineering, application development, infrastructure, and deployment so the pieces behave like one product."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)]">
          {serviceAreas.map((service, i) => (
            <Link
              href={`/services#${serviceIds[i]}`}
              key={service.title}
              className="service-link group relative bg-[var(--surface)] p-8 lg:p-10 transition-[background-color] duration-150"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[var(--accent)] font-medium">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="text-[var(--accent)]">↗</span>
              </div>
              <h3 className="mt-4 text-[length:var(--text-lg)] font-medium tracking-[-0.02em]">
                {service.title}
              </h3>
              <p className="mt-2 text-[length:var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                {service.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <LinkArrow href="/services">Explore all services</LinkArrow>
        </div>
      </Container>
    </section>
  );
}
