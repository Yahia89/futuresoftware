import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { services } from "@/content/company";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product engineering, web and mobile development, backend infrastructure, modernization, and technical consulting.",
};

export default function ServicesPage() {
  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl stagger-in">
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Services
            </p>
            <h1 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              From idea to production software.
            </h1>
            <p className="mt-5 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
              Future Software combines product thinking, design engineering, and
              software engineering into one engagement. We don't hand off between
              teams — we build.
            </p>
          </div>
        </Container>
      </section>

      {/* Service areas */}
      <section className="pb-[var(--space-section)]">
        <Container>
          <div className="flex flex-col">
            {services.map((service, i) => (
              <div
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-12 border-b border-[var(--border)] first:pt-0 last:border-b-0"
              >
                <div className="lg:col-span-1">
                  <span className="font-mono text-[var(--text-xs)] text-[var(--muted)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h2 className="text-[var(--text-xl)] font-medium tracking-[-0.02em]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                    {service.summary}
                  </p>
                </div>
                <div className="lg:col-span-5 lg:col-start-7">
                  <ul className="flex flex-col gap-2">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-[var(--text-sm)] text-[var(--muted)] flex items-start gap-3"
                      >
                        <span className="mt-2 w-1 h-1 rounded-full bg-[var(--muted)] opacity-40 shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-[var(--space-section)] bg-[var(--surface)]">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-[var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
              We'd like to hear about what you're building and how we can help.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary">
                Start a conversation
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
