import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container } from "@/components/ui/container";
import { Button, LinkArrow } from "@/components/ui/button";

export const metadata = pageMetadata("/about");

const principles = [
  {
    title: "Practical software",
    description:
      "We build things that solve real problems, not things that look impressive in a pitch deck.",
  },
  {
    title: "Thoughtful design",
    description:
      "Every interface decision is made with the actual user in mind — their workflow, their constraints, their environment.",
  },
  {
    title: "Production quality",
    description:
      "Our code ships to real operations. We build with the durability and reliability that requires.",
  },
  {
    title: "Long-term thinking",
    description:
      "We make architectural decisions that serve you in two years, not just two weeks.",
  },
  {
    title: "Technical curiosity",
    description:
      "We stay close to the craft. We care about how things work, not just that they work.",
  },
  {
    title: "Clear communication",
    description:
      "No jargon walls. We explain what we're doing and why, in language your whole team can follow.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <PageStructuredData path="/about" />
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                About
              </p>
            </div>

            <h1 className="text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              We started by building software for a business we understood.
            </h1>
            <p className="mt-6 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
              Future Software LLC was formed in Minnesota in 2026. We build software products and custom systems, drawing on firsthand experience inside an operating transportation business.
            </p>
            <p className="mt-4 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6] max-w-xl">
              We built a complete software platform for Future Transportation
              LLC — a connected system for dispatch, driver workflows, mobile
              operations, and administration. It's used every day. That
              experience taught us how to approach every engagement: understand
              the operation first, then build the software.
            </p>
            <div className="mt-6"><LinkArrow href="/work/future-transportation">Explore the Future Transportation case study</LinkArrow></div>
          </div>
        </Container>
      </section>

      {/* Craft Detail Section */}
      <section className="pb-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl mb-8">
            <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-2">
              Engineering & Aesthetics
            </p>
            <h2 className="text-[length:var(--text-2xl)] font-medium tracking-[-0.025em]">
              Obsessive attention to the underlying mechanics.
            </h2>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-3 border-y border-[var(--border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
            {[
              ["Interfaces", "Clear enough to use under real working conditions."],
              ["Systems", "Connected around the people and processes they serve."],
              ["Details", "Considered from the data model to the final interaction."],
            ].map(([title, description]) => <div className="py-7 sm:px-7 first:pl-0" key={title}><dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">{title}</dt><dd className="mt-3 text-[length:var(--text-base)]">{description}</dd></div>)}
          </dl>
        </Container>
      </section>

      {/* Philosophy */}
      <section className="py-[var(--space-section)] bg-[var(--surface)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">How we think</h2>
              <p className="text-[length:var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                Core operating principles guiding every architecture, line of code, and client interaction.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {principles.map((p) => (
                  <div key={p.title} className="p-4 bg-[var(--background)] rounded-sm border border-[var(--border-subtle)]">
                    <h3 className="text-[length:var(--text-base)] font-medium tracking-[-0.01em]">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[length:var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Team / Structure */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Team
            </p>
            <h2 className="text-[length:var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
              Small team, serious work.
            </h2>
            <p className="mt-4 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
              We're a focused engineering team based in Minnesota. We work
              directly with clients — no layers of account managers or
              handoffs between departments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { role: "Founder · Systems Engineering", location: "Minnesota" },
            ].map((member, i) => (
              <div key={i} className="p-6 bg-[var(--surface)] border border-[var(--border)] rounded-sm">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-4">
                  <span className="font-mono text-[10px] uppercase text-[var(--muted)]">Core Team</span>
                  <span className="font-mono text-[10px] text-[var(--muted)]">{member.location}</span>
                </div>
                <p className="text-[length:var(--text-lg)] font-medium">
                  {member.role}
                </p>
                <p className="mt-2 text-[length:var(--text-xs)] text-[var(--muted)]">
                  Direct involvement in the architecture, implementation, and ongoing development of the software we build.
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-[var(--space-section)] bg-[var(--surface-subtle)] border-t border-[var(--border)]">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-[length:var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              Want to work with us?
            </h2>
            <p className="mt-4 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
              We're always interested in challenging software problems.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary">
                Get in touch
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
