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
    <section className="py-[var(--space-section)] bg-[var(--surface)] relative overflow-hidden">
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
              className="group relative bg-[var(--surface)] p-8 lg:p-10 transition-[background-color] duration-200 ease-[var(--ease-out)] hover:bg-[var(--background)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[var(--muted)] opacity-50 transition-[opacity,color] duration-150 ease-[var(--ease-out)] group-hover:opacity-100 group-hover:text-[var(--foreground)] font-medium">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[10px] text-[var(--muted)] opacity-0 transition-opacity duration-150 ease-[var(--ease-out)] group-hover:opacity-60">
                  SYS.SRV
                </span>
              </div>
              <h3 className="mt-4 text-[var(--text-lg)] font-medium tracking-[-0.02em]">
                {service.title}
              </h3>
              <p className="mt-2 text-[var(--text-sm)] text-[var(--muted)] leading-[1.6] transition-transform duration-200 ease-[var(--ease-out)] md:group-hover:translate-x-1">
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
