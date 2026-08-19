import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { DitherField } from "@/components/visuals/dither-field/dither-field.client";
import { company } from "@/content/company";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-[var(--header-height)] overflow-hidden">
      {/* Dither field with edge dissolve — occupies right portion on desktop, full bleed ambient on mobile */}
      <div className="absolute inset-0 md:left-[42%] opacity-60 md:opacity-100 pointer-events-none">
        <DitherField mode="hero" className="w-full h-full" />
      </div>

      {/* Subtle edge gradient fade for guaranteed editorial contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/90 md:via-[var(--background)]/75 md:to-transparent pointer-events-none" />

      {/* Technical coordinate registration marks */}
      <div className="absolute top-[calc(var(--header-height)+1.5rem)] right-6 hidden lg:flex flex-col items-end gap-1 font-mono text-[10px] text-[var(--muted)] opacity-50 select-none pointer-events-none">
        <span>FIELD.LOC // 44°58'N 93°15'W</span>
        <span>RES // 8×8 BAYER ORD.DITHER</span>
      </div>

      <Container className="relative z-10 py-12 md:py-20">
        <div className="max-w-2xl stagger-in">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)] opacity-70 animate-pulse" />
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.12em] text-[var(--muted)]">
              Independent software studio · Minnesota
            </p>
          </div>

          {/* Headline */}
          <h1 className="text-[var(--text-5xl)] font-medium tracking-[-0.035em] leading-[1.04]">
            {company.tagline}
          </h1>

          {/* Supporting copy */}
          <p className="mt-6 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-lg">
            {company.description}
          </p>

          {/* CTA pair */}
          <div className="mt-10 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
            <Button href="/contact" variant="primary">
              Start a project
            </Button>
            <Button href="/work" variant="secondary">
              See our work
            </Button>
          </div>

          {/* Micro capability highlights */}
          <div className="mt-14 pt-8 border-t border-[var(--border)] grid grid-cols-3 gap-4 max-w-lg">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">Focus</p>
              <p className="mt-1 text-[var(--text-xs)] font-medium">Production Systems</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">Platforms</p>
              <p className="mt-1 text-[var(--text-xs)] font-medium">Web · iOS · Android</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]">Model</p>
              <p className="mt-1 text-[var(--text-xs)] font-medium">Direct Engineering</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
