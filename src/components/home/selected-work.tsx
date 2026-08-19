import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { LinkArrow } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { caseStudies } from "@/content/company";

export function SelectedWork() {
  const featured = caseStudies.find((c) => c.featured);
  if (!featured) return null;

  return (
    <section className="py-[var(--space-section)]">
      <Container>
        <SectionHeading
          eyebrow="Selected work"
          title="Built for real operations, not concept demos."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Media */}
          <div className="lg:col-span-7">
            <MediaPlaceholder
              label="Future Transportation — Dispatch Interface"
              aspectRatio="16/10"
            />
          </div>

          {/* Description */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-3">
              {featured.industry}
            </p>
            <h3 className="text-[var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
              {featured.client}
            </h3>
            <p className="mt-3 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
              {featured.title}
            </p>

            {/* Platform tags */}
            <div className="mt-5 flex gap-2 flex-wrap">
              {featured.platforms.map((p) => (
                <span
                  key={p}
                  className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] border border-[var(--border)] px-2 py-1 rounded-sm"
                >
                  {p}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <LinkArrow href={`/work/${featured.slug}`}>
                View case study
              </LinkArrow>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
