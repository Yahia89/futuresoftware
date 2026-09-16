import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container } from "@/components/ui/container";
import { Button, LinkArrow } from "@/components/ui/button";
import { capabilities, engagementModels, procurement, company } from "@/content/company";

export const metadata = pageMetadata("/capabilities");

export default function CapabilitiesPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <PageStructuredData path="/capabilities" />
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                Capabilities
              </p>
            </div>

            <h1 className="text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              Engineering capability for serious software problems.
            </h1>
            <p className="mt-5 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
              Future Software delivers custom software engineering, application
              development, and technical consulting to organizations that need
              production-quality systems.
            </p>
          </div>
        </Container>
      </section>

      {/* Core Capabilities */}
      <section className="pb-[var(--space-section)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                Core capabilities
              </p>
              <p className="text-[length:var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                Structured for technical precision, durability, and production readiness.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="flex flex-col">
                {capabilities.map((cap, i) => (
                  <li
                    key={cap}
                    className="py-4 border-b border-[var(--border)] first:pt-0 last:border-b-0 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[10px] text-[var(--accent)] shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[length:var(--text-base)] font-medium">{cap}</span>
                    </div>

                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Relevant Experience */}
      <section className="py-[var(--space-section)] bg-[var(--surface)]">
        <Container>
          <div className="max-w-3xl">
            <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Relevant experience
            </p>
            <h2 className="text-[length:var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
              Commercial production experience.
            </h2>
            <p className="mt-4 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
              Future Software designed, built, and deployed a complete
              transportation operations platform for Future Transportation LLC —
              a connected system spanning web, iOS, and Android — now used in
              daily production operations.
            </p>
            <div className="mt-6">
              <LinkArrow href="/work/future-transportation">
                View case study
              </LinkArrow>
            </div>
          </div>
        </Container>
      </section>

      {/* Engagement Models */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Engagement models
            </p>
            <h2 className="text-[length:var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
              Flexible engagement, consistent quality.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--border)]">
            {engagementModels.map((model) => (
              <div key={model.title} className="bg-[var(--background)] p-8 transition-colors duration-150 hover:bg-[var(--surface-subtle)]">
                <h3 className="text-[length:var(--text-lg)] font-medium tracking-[-0.02em]">
                  {model.title}
                </h3>
                <p className="mt-2 text-[length:var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                  {model.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Procurement / Capability Statement */}
      <section className="py-[var(--space-section)] bg-[var(--surface)]">
        <Container>
          <div className="max-w-2xl">
            <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Procurement
            </p>
            <h2 className="text-[length:var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
              Working with government and enterprise.
            </h2>
            <p className="mt-4 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
              Future Software is structured to support project delivery,
              subcontracting, and technical partnerships with public-sector
              organizations, prime contractors, and regulated industries.
            </p>

            <dl className="mt-8 border-t border-[var(--border)] divide-y divide-[var(--border)]">
              {[
                ["Legal name", company.legalName],
                ["Based in", "Minnesota, United States"],
                ["Established", "2026"],
                ["Engagements", "Project delivery, product development, consulting, and subcontracting"],
                ...(procurement.uei ? [["UEI", procurement.uei]] : []),
                ...(procurement.cage ? [["CAGE", procurement.cage]] : []),
                ...(procurement.naics.length ? [["NAICS", procurement.naics.join("; ")]] : []),
                ...(procurement.certifications.length ? [["Certifications", procurement.certifications.join("; ")]] : []),
                ...(procurement.contractVehicles.length ? [["Contract vehicles", procurement.contractVehicles.join("; ")]] : []),
              ].map(([label, value]) => <div key={label} className="py-4 grid sm:grid-cols-[140px_1fr] gap-2"><dt className="font-mono text-[11px] uppercase tracking-wide text-[var(--muted)]">{label}</dt><dd className="text-[length:var(--text-sm)]">{value}</dd></div>)}
            </dl>
            <p className="mt-6 text-[length:var(--text-sm)] text-[var(--muted)]">Explore our <a className="underline underline-offset-4" href="/services">software development services</a> or discuss the requirements for your procurement process.</p>

            <div className="mt-8">
              <Button href="/contact" variant="secondary">
                Discuss your requirements
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
