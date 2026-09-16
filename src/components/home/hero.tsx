import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { DitherField } from "@/components/visuals/dither-field/dither-field.client";
import { company } from "@/content/company";

export function Hero() {
  return (
    <section className="hero">
      <Container className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="registration-dot" aria-hidden="true" />Independent software studio · Minnesota</p>
          <h1>{company.tagline}</h1>
          <p className="hero-description">{company.description}</p>
          <div className="hero-actions">
            <Button href="/contact">Start a project <span aria-hidden="true">↗</span></Button>
            <Button href="/work" variant="secondary">See our work</Button>
          </div>
          <dl className="hero-facts">
            <div><dt>Focus</dt><dd>Production systems</dd></div>
            <div><dt>Platforms</dt><dd>Web · iOS · Android</dd></div>
            <div><dt>Model</dt><dd>Direct engineering</dd></div>
          </dl>
        </div>
        <div className="hero-art">
          <div className="hero-art-heading" aria-hidden="true"><span>Material study / 01</span><span>Printed signal</span></div>
          <DitherField mode="hero" className="hero-canvas" />
          <div className="hero-art-caption" aria-hidden="true"><span>Continuous systems.<br />Considered details.</span><span className="print-swatches"><i /><i /><i /><i /></span></div>
        </div>
      </Container>
    </section>
  );
}
