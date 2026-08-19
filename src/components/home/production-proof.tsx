import { Container } from "@/components/ui/container";
import { DitherField } from "@/components/visuals/dither-field/dither-field.client";

export function ProductionProof() {
  return (
    <section className="relative py-[var(--space-section)] bg-[var(--foreground)] text-[var(--background)] overflow-hidden">
      {/* Dark theme inverted dither field backdrop */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <DitherField mode="proof" className="w-full h-full" />
      </div>

      {/* Subtle vignette gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[var(--foreground)] via-transparent to-[var(--foreground)] pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6 border border-[var(--background)]/20 px-3 py-1 rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 opacity-90 animate-pulse" />
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] opacity-80">
              Live In Operations
            </p>
          </div>

          <h2 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
            Built in production, not in&nbsp;theory.
          </h2>

          <p className="mt-6 text-[var(--text-lg)] opacity-80 leading-[1.6] max-w-xl mx-auto">
            Our software engineering originated inside our operating sister company, Future Transportation LLC. We designed, deployed, and run a complete connected platform — dispatch consoles, driver apps, trip management, and cloud infrastructure — in daily service.
          </p>

          <p className="mt-4 text-[var(--text-base)] opacity-60 leading-[1.6] max-w-lg mx-auto">
            We don't build concept software that breaks under real-world pressure. We understand the physical operation first, then engineer the software around it.
          </p>

          {/* Operational Proof Highlights — Verifiable Architecture */}
          <div className="mt-12 pt-8 border-t border-[var(--background)]/10 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto text-left">
            <div className="p-4 rounded-sm bg-[var(--background)]/5 border border-[var(--background)]/10">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-60">
                Operating Context
              </p>
              <p className="text-[var(--text-base)] font-medium mt-1.5">
                Sister Company Fleet
              </p>
              <p className="text-[var(--text-xs)] opacity-60 mt-1 leading-[1.5]">
                Field-tested in daily NEMT passenger operations across Minnesota.
              </p>
            </div>

            <div className="p-4 rounded-sm bg-[var(--background)]/5 border border-[var(--background)]/10">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-60">
                Resilience Design
              </p>
              <p className="text-[var(--text-base)] font-medium mt-1.5">
                Offline-First Sync
              </p>
              <p className="text-[var(--text-xs)] opacity-60 mt-1 leading-[1.5]">
                Store-and-forward architecture ensuring driver actions survive dead zones.
              </p>
            </div>

            <div className="p-4 rounded-sm bg-[var(--background)]/5 border border-[var(--background)]/10">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-60">
                Delivery Model
              </p>
              <p className="text-[var(--text-base)] font-medium mt-1.5">
                Direct Engineering
              </p>
              <p className="text-[var(--text-xs)] opacity-60 mt-1 leading-[1.5]">
                Direct builder engagement with no intermediary handoffs or sales fluff.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
