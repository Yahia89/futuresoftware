import { Container } from "@/components/ui/container";

const steps = [
  { label: "Understand the operation", description: "We learn how your business actually works before proposing solutions: the people, the workflows, and the constraints that shape a useful product." },
  { label: "Design the system", description: "Architecture, data models, and interfaces shaped around your operation. We make the important decisions together before they become expensive to change." },
  { label: "Build the product", description: "A working system, delivered in clear increments. We test the details that matter in daily use, from the first interaction to the difficult edge cases." },
  { label: "Stay for the hard parts", description: "Deployment is a beginning. We support, refine, and evolve the software as your operation grows and new needs become clear." },
];

export function Approach() {
  return (
    <section className="py-[var(--space-section)]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-4">Our approach</p>
            <h2 className="text-[length:var(--text-3xl)] leading-[1.15]">Software built around your operation.</h2>
            <div className="mt-10 hidden lg:flex gap-1.5 items-end" aria-hidden="true">{[12,22,32,42].map((height,i) => <span key={height} style={{height,background:i===3?'var(--accent)':'var(--border-strong)'}} className="w-3" />)}</div>
          </div>
          <ol className="lg:col-span-7 lg:col-start-6">
            {steps.map((step, i) => (
              <li key={step.label} className="py-8 border-b border-[var(--border)] first:pt-0 last:border-b-0 flex gap-6">
                <span className="font-mono text-[length:var(--text-xs)] text-[var(--accent)] mt-1 shrink-0" aria-hidden="true">0{i+1}</span>
                <div><h3 className="text-[length:var(--text-xl)]">{step.label}</h3><p className="mt-3 text-[length:var(--text-sm)] text-[var(--muted)] leading-[1.7]">{step.description}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
