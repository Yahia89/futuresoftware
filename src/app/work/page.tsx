import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container } from "@/components/ui/container";
import { LinkArrow } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { caseStudies } from "@/content/company";

export const metadata = pageMetadata("/work");

export default function WorkPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <PageStructuredData path="/work" />
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                Work
              </p>
            </div>

            <h1 className="text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              Work built for the real world.
            </h1>
            <p className="mt-5 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
              Software designed, engineered, and deployed for organizations
              solving real operational problems.
            </p>
          </div>
        </Container>
      </section>

      {/* Case studies list */}
      <section className="pb-[var(--space-section)]">
        <Container>
          {caseStudies.map((study) => (
            <article
              key={study.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-12 border-t border-[var(--border)] items-center"
            >
              <div className="lg:col-span-7">
                <MediaPlaceholder
                  label={`${study.client} — Connected Dispatch Engine`}
                  aspectRatio="16/10"
                  type="dispatch"
                />
              </div>
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
                  <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                    {study.industry}
                  </p>
                </div>

                <h2 className="text-[length:var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
                  {study.client}
                </h2>
                <p className="mt-3 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                  {study.summary}
                </p>

                <div className="mt-5 flex gap-2 flex-wrap">
                  {study.services.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] border border-[var(--border)] px-2.5 py-1 rounded-sm bg-[var(--surface-subtle)]"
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
