import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About",
  description:
    "Future Software was created after building production software for a real operating business. We believe the best products begin with firsthand understanding.",
};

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
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl stagger-in">
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              About
            </p>
            <h1 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              We started by building software for a business we understood.
            </h1>
            <p className="mt-6 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
              Future Software was created after software built for a real
              operating business proved that the best products begin with
              firsthand understanding of the problem.
            </p>
            <p className="mt-4 text-[var(--text-base)] text-[var(--muted)] leading-[1.6] max-w-xl">
              We built a complete software platform for Future Transportation
              LLC — a connected system for dispatch, driver workflows, mobile
              operations, and administration. It's used every day. That
              experience taught us how to approach every engagement: understand
              the operation first, then build the software.
            </p>
          </div>
        </Container>
      </section>

      {/* Philosophy */}
      <section className="pb-[var(--space-section)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                How we think
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {principles.map((p) => (
                  <div key={p.title}>
                    <h3 className="text-[var(--text-base)] font-medium tracking-[-0.01em]">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                      {p.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Team placeholder */}
      <section className="py-[var(--space-section)] bg-[var(--surface)]">
        <Container>
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Team
            </p>
            <h2 className="text-[var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
              Small team, serious work.
            </h2>
            <p className="mt-4 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
              We're a focused engineering team based in Minnesota. We work
              directly with clients — no layers of account managers or
              handoffs between departments.
            </p>
          </div>

          {/* Founder / team placeholders — typographic until real photos are supplied */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { initials: "—", role: "Founder · Engineering" },
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-[3/4] bg-[var(--background)] border border-[var(--border)] rounded-sm flex items-center justify-center">
                  <span className="text-[var(--text-3xl)] text-[var(--muted)] opacity-30 font-light">
                    {member.initials}
                  </span>
                </div>
                <p className="mt-4 font-mono text-[var(--text-xs)] text-[var(--muted)] tracking-[0.05em]">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-[var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              Want to work with us?
            </h2>
            <p className="mt-4 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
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
