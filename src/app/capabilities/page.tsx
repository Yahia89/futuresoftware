import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button, LinkArrow } from "@/components/ui/button";
import { capabilities, engagementModels, procurement } from "@/content/company";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Custom software engineering, application development, systems integration, and technical consulting. Built for enterprises, government, and growing organizations.",
};

export default function CapabilitiesPage() {
  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl stagger-in">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                Capabilities
              </p>
            </div>

            <h1 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              Engineering capability for serious software problems.
            </h1>
            <p className="mt-5 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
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
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                Core capabilities
              </p>
              <p className="text-[var(--text-sm)] text-[var(--muted)] leading-[1.6]">
                Structured for technical precision, durability, and production readiness.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <ul className="flex flex-col">
                {capabilities.map((cap, i) => (
                  <li
                    key={cap}
                    className="group py-4 border-b border-[var(--border)] first:pt-0 last:border-b-0 flex items-center justify-between transition-colors duration-150 ease-[var(--ease-out)] hover:bg-[var(--surface-subtle)] px-2 -mx-2 rounded-sm"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[10px] text-[var(--muted)] opacity-50 shrink-0 group-hover:opacity-100 group-hover:text-[var(--foreground)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[var(--text-base)] font-medium">{cap}</span>
                    </div>
                    <span className="font-mono text-[10px] text-[var(--muted)] opacity-0 group-hover:opacity-60 transition-opacity duration-150">
                      VERIFIED
                    </span>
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
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Relevant experience
            </p>
            <h2 className="text-[var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
              Commercial production experience.
            </h2>
            <p className="mt-4 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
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
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Engagement models
            </p>
            <h2 className="text-[var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
              Flexible engagement, consistent quality.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[var(--border)]">
            {engagementModels.map((model) => (
              <div key={model.title} className="bg-[var(--background)] p-8 transition-colors duration-150 hover:bg-[var(--surface-subtle)]">
                <h3 className="text-[var(--text-lg)] font-medium tracking-[-0.02em]">
                  {model.title}
                </h3>
                <p className="mt-2 text-[var(--text-sm)] text-[var(--muted)] leading-[1.6]">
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
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Procurement
            </p>
            <h2 className="text-[var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
              Working with government and enterprise.
            </h2>
            <p className="mt-4 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
              Future Software is structured to support project delivery,
              subcontracting, and technical partnerships with public-sector
              organizations, prime contractors, and regulated industries.
            </p>

            {/* Procurement details */}
            <div className="mt-8 border-t border-[var(--border)] pt-6 space-y-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-2">
                  Primary NAICS Codes
                </p>
                <div className="flex flex-col gap-1.5 font-mono text-[var(--text-xs)]">
                  {procurement.naics.map((code) => (
                    <div key={code} className="p-2 rounded-sm bg-[var(--background)] border border-[var(--border-subtle)] text-[var(--foreground)]">
                      {code}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 rounded-sm bg-[var(--background)] border border-[var(--border-subtle)]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-1">
                    SAM.gov Status
                  </p>
                  <p className="text-[var(--text-sm)] font-medium">
                    {procurement.certifications[0]}
                  </p>
                </div>
                <div className="p-3 rounded-sm bg-[var(--background)] border border-[var(--border-subtle)]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-1">
                    Contracting
                  </p>
                  <p className="text-[var(--text-sm)] font-medium">
                    Direct Prime & Subcontracting
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button href="/contact" variant="secondary">
                Request capability statement
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
