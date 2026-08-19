import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { LinkArrow } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { caseStudies } from "@/content/company";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Software built for the real world. Case studies and project work from Future Software.",
};

export default function WorkPage() {
  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl stagger-in">
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Work
            </p>
            <h1 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              Work built for the real world.
            </h1>
            <p className="mt-5 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
              Software designed, engineered, and deployed for organizations
              solving real operational problems.
            </p>
          </div>
        </Container>
      </section>

      {/* Case studies */}
      <section className="pb-[var(--space-section)]">
        <Container>
          {caseStudies.map((study) => (
            <article
              key={study.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 border-t border-[var(--border)]"
            >
              <div className="lg:col-span-7">
                <MediaPlaceholder
                  label={`${study.client} — Operations Dashboard`}
                  aspectRatio="16/10"
                />
              </div>
              <div className="lg:col-span-5 flex flex-col justify-center">
                <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-3">
                  {study.industry}
                </p>
                <h2 className="text-[var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
                  {study.client}
                </h2>
                <p className="mt-3 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                  {study.summary}
                </p>

                <div className="mt-4 flex gap-2 flex-wrap">
                  {study.services.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] border border-[var(--border)] px-2 py-1 rounded-sm"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <LinkArrow href={`/work/${study.slug}`}>
                    View case study
                  </LinkArrow>
                </div>
              </div>
            </article>
          ))}
        </Container>
      </section>
    </div>
  );
}
