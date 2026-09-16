import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="pt-[calc(var(--header-height)+var(--space-section))] pb-[var(--space-section)]">
      <Container>
        <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">404 / Page not found</p>
        <h1 className="mt-5 max-w-3xl text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">This page is outside the plan.</h1>
        <p className="mt-6 max-w-xl text-[length:var(--text-lg)] text-[var(--muted)]">The address may have changed, or the page may no longer be here. Our work and services are a good place to continue.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Return home</Button>
          <Button href="/work" variant="secondary">Explore our work</Button>
        </div>
      </Container>
    </section>
  );
}
