import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { DitherField } from "@/components/visuals/dither-field/dither-field.client";
import { company } from "@/content/company";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-[var(--header-height)]">
      {/* Dither field — occupies right portion on desktop, background on mobile */}
      <div className="absolute inset-0 md:left-[45%] opacity-40 md:opacity-100">
        <DitherField className="w-full h-full" />
      </div>

      {/* Gradient fade for text readability on mobile */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)] md:via-[var(--background)]/80 to-transparent pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-2xl stagger-in">
          {/* Eyebrow */}
          <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-6">
            Independent software studio · Minnesota
          </p>

          {/* Headline */}
          <h1 className="text-[var(--text-5xl)] font-medium tracking-[-0.035em] leading-[1.05]">
            {company.tagline}
          </h1>

          {/* Supporting copy */}
          <p className="mt-6 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-lg">
            {company.description}
          </p>

          {/* CTA pair */}
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Button href="/contact" variant="primary">
              Start a project
            </Button>
            <Button href="/work" variant="secondary">
              See our work
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
