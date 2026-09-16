import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="py-[var(--space-section)] relative">
      <Container>
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4 font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
            <span>Initiate</span>
          </div>

          <h2 className="text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
            Something complicated to&nbsp;build?
          </h2>
          <p className="mt-4 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.55]">
            Tell us where it hurts. We'll help turn it into reliable, production-grade software.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <Button href="/contact" variant="primary">
              Start a conversation
            </Button>
            <span className="font-mono text-[length:var(--text-xs)] text-[var(--muted)]">
              Direct founder & engineering response
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
