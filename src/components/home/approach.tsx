import { Container } from "@/components/ui/container";

const steps = [
  {
    label: "Understand the operation",
    description:
      "We learn how your business actually works before proposing solutions.",
  },
  {
    label: "Design the system",
    description:
      "Architecture, interfaces, and workflows shaped around real constraints.",
  },
  {
    label: "Build the product",
    description:
      "Engineering that prioritizes durability, performance, and craft.",
  },
  {
    label: "Stay for the hard parts",
    description:
      "We don't hand off and disappear. We iterate alongside your operation.",
  },
];

export function Approach() {
  return (
    <section className="py-[var(--space-section)]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Our approach
            </p>
            <h2 className="text-[var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              Software built around your operation, not the other way around.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <ol className="flex flex-col">
              {steps.map((step, i) => (
                <li
                  key={step.label}
                  className="py-6 border-b border-[var(--border)] first:pt-0 last:border-b-0"
                >
                  <div className="flex gap-6 items-start">
                    <span className="font-mono text-[var(--text-xs)] text-[var(--muted)] mt-1 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[var(--text-lg)] font-medium tracking-[-0.02em]">
                        {step.label}
                      </p>
                      <p className="mt-1.5 text-[var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
