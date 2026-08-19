import { Container } from "@/components/ui/container";

export function ProductionProof() {
  return (
    <section className="py-[var(--space-section)] bg-[var(--foreground)] text-[var(--background)]">
      <Container>
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] opacity-50 mb-6">
            Production proof
          </p>
          <h2 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
            Built in production, not in&nbsp;theory.
          </h2>
          <p className="mt-6 text-[var(--text-lg)] opacity-60 leading-[1.6] max-w-xl mx-auto">
            Our first product started with a real operation. We built a connected
            software platform for Future Transportation LLC — dispatch, driver
            workflows, trip operations, and mobile tools — designed for production
            use from day one.
          </p>
          <p className="mt-4 text-[var(--text-base)] opacity-40 leading-[1.6] max-w-lg mx-auto">
            That experience shapes how we work today: understand the operation
            first, then design the software around it.
          </p>
        </div>
      </Container>
    </section>
  );
}
