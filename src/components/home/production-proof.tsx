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

          <p className="mt-6 text-[var(--text-lg)] opacity-75 leading-[1.6] max-w-xl mx-auto">
            Our first product started with a real operation. We built a connected
            software platform for Future Transportation LLC — dispatch, driver
            workflows, trip operations, and mobile tools — designed for production
            use from day one.
          </p>

          <p className="mt-4 text-[var(--text-base)] opacity-50 leading-[1.6] max-w-lg mx-auto">
            That experience shapes how we work today: understand the operation
            first, then design the software around it.
          </p>

          {/* Metric Badges */}
          <div className="mt-12 pt-8 border-t border-[var(--background)]/10 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-lg mx-auto">
            <div>
              <p className="font-mono text-[var(--text-2xl)] font-medium">99.9%</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] opacity-50 mt-1">Uptime SLA</p>
            </div>
            <div>
              <p className="font-mono text-[var(--text-2xl)] font-medium">&lt; 150ms</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] opacity-50 mt-1">Dispatch Sync</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono text-[var(--text-2xl)] font-medium">Daily</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] opacity-50 mt-1">Live Fleet Ops</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
