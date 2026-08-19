import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkArrow } from "@/components/ui/button";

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
    <section className="py-[var(--space-section)] bg-[var(--surface)]">
      <Container>
        <SectionHeading
          eyebrow="What we build"
          title="From system architecture to the final interaction."
          description="We work across product strategy, design engineering, application development, infrastructure, and deployment so the pieces behave like one product."
        />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)]">
          {serviceAreas.map((service, i) => (
            <div
              key={service.title}
              className="bg-[var(--surface)] p-8 lg:p-10"
            >
              <span className="font-mono text-[10px] text-[var(--muted)] opacity-50">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-[var(--text-lg)] font-medium tracking-[-0.02em]">
                {service.title}
              </h3>
              <p className="mt-2 text-[var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12">
          <LinkArrow href="/services">Explore all services</LinkArrow>
        </div>
      </Container>
    </section>
  );
}
