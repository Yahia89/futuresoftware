import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="py-[var(--space-section)]">
      <Container>
        <div className="max-w-2xl">
          <h2 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
            Something complicated to&nbsp;build?
          </h2>
          <p className="mt-4 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55]">
            Tell us where it hurts. We'll help turn it into software.
          </p>
          <div className="mt-8">
            <Button href="/contact" variant="primary">
              Start a conversation
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
