import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { services } from "@/content/company";

export const metadata = pageMetadata("/services");

const abstractSchematics = [
  // 01: Product Engineering
  {
    schema: "SPEC // ARCH // TEST // PROD",
    diagram: (
      <svg aria-hidden="true" className="w-full h-8 text-[var(--muted)]" viewBox="0 0 260 32" fill="none" stroke="currentColor">
        <rect x="2" y="6" width="48" height="20" rx="2" strokeWidth="1" />
        <text x="26" y="19" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">SPEC</text>
        <path d="M50 16 L74 16" strokeWidth="1" strokeDasharray="2 2" />
        <rect x="74" y="6" width="54" height="20" rx="2" strokeWidth="1" />
        <text x="101" y="19" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">ARCH</text>
        <path d="M128 16 L152 16" strokeWidth="1" strokeDasharray="2 2" />
        <rect x="152" y="6" width="48" height="20" rx="2" strokeWidth="1" />
        <text x="176" y="19" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">BUILD</text>
        <path d="M200 16 L224 16" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx="236" cy="16" r="8" strokeWidth="1" fill="var(--foreground)" />
        <text x="236" y="19" textAnchor="middle" fill="var(--background)" fontSize="7" fontFamily="monospace">LIVE</text>
      </svg>
    ),
  },
  // 02: Web Platforms
  {
    schema: "EDGE // SSR // PERSISTENCE",
    diagram: (
      <svg aria-hidden="true" className="w-full h-8 text-[var(--muted)]" viewBox="0 0 260 32" fill="none" stroke="currentColor">
        <path d="M10 8 H 250 M 10 16 H 250 M 10 24 H 250" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="60" cy="16" r="4" fill="var(--foreground)" />
        <circle cx="130" cy="16" r="4" fill="currentColor" />
        <circle cx="200" cy="16" r="4" fill="var(--foreground)" />
      </svg>
    ),
  },
  // 03: Mobile
  {
    schema: "CROSS-PLATFORM // SYNC // OFFLINE",
    diagram: (
      <svg aria-hidden="true" className="w-full h-8 text-[var(--muted)]" viewBox="0 0 260 32" fill="none" stroke="currentColor">
        <rect x="30" y="4" width="28" height="24" rx="2" strokeWidth="1" />
        <path d="M58 16 L100 16 M160 16 L202 16" strokeWidth="1" strokeDasharray="2 2" />
        <rect x="100" y="8" width="60" height="16" rx="2" strokeWidth="1" fill="var(--surface-subtle)" />
        <text x="130" y="19" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">SYNC BUS</text>
        <rect x="202" y="4" width="28" height="24" rx="2" strokeWidth="1" />
      </svg>
    ),
  },
  // 04: Systems & Integrations
  {
    schema: "INGEST // QUEUE // WORKER // API",
    diagram: (
      <svg aria-hidden="true" className="w-full h-8 text-[var(--muted)]" viewBox="0 0 260 32" fill="none" stroke="currentColor">
        <circle cx="30" cy="16" r="6" strokeWidth="1" />
        <path d="M36 16 L80 16" strokeWidth="1" />
        <rect x="80" y="6" width="90" height="20" rx="2" strokeWidth="1" />
        <text x="125" y="19" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">EVENT PIPELINE</text>
        <path d="M170 16 L220 16" strokeWidth="1" />
        <circle cx="226" cy="16" r="6" strokeWidth="1" fill="currentColor" />
      </svg>
    ),
  },
  // 05: Modernization
  {
    schema: "ISOLATE // STRANGLE // MIGRATE",
    diagram: (
      <svg aria-hidden="true" className="w-full h-8 text-[var(--muted)]" viewBox="0 0 260 32" fill="none" stroke="currentColor">
        <rect x="20" y="6" width="60" height="20" rx="1" strokeWidth="1" strokeDasharray="2 2" />
        <text x="50" y="19" textAnchor="middle" fill="currentColor" fontSize="8" fontFamily="monospace">LEGACY</text>
        <path d="M80 16 L160 16" strokeWidth="1.5" />
        <rect x="160" y="6" width="70" height="20" rx="2" strokeWidth="1" fill="var(--surface-subtle)" />
        <text x="195" y="19" textAnchor="middle" fill="var(--foreground)" fontSize="8" fontFamily="monospace">MODERN SYS</text>
      </svg>
    ),
  },
  // 06: Technical Consulting
  {
    schema: "AUDIT // ROADMAP // EXECUTION",
    diagram: (
      <svg aria-hidden="true" className="w-full h-8 text-[var(--muted)]" viewBox="0 0 260 32" fill="none" stroke="currentColor">
        <path d="M20 26 L80 16 L160 20 L240 6" strokeWidth="1.5" />
        <circle cx="20" cy="26" r="3" fill="currentColor" />
        <circle cx="80" cy="16" r="3" fill="currentColor" />
        <circle cx="160" cy="20" r="3" fill="currentColor" />
        <circle cx="240" cy="6" r="4" fill="var(--foreground)" />
      </svg>
    ),
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <PageStructuredData path="/services" />
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                Services
              </p>
            </div>

            <h1 className="text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              From idea to production software.
            </h1>
            <p className="mt-5 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
              Future Software combines product thinking, design engineering, and
              software engineering into one engagement. We don't hand off between
              teams — we build.
            </p>
          </div>
        </Container>
      </section>

      {/* Service areas with procedural abstract diagrams */}
      <section className="pb-[var(--space-section)]">
        <Container>
          <div className="flex flex-col">
            {services.map((service, i) => (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-12 border-b border-[var(--border)] first:pt-0 last:border-b-0"
              >
                {/* Index */}
                <div className="lg:col-span-1">
                  <span className="font-mono text-[length:var(--text-xs)] text-[var(--muted)] font-medium">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Title & Summary */}
                <div className="lg:col-span-4">
                  <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em]">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                    {service.summary}
                  </p>

                  {/* Procedural Abstract Diagram */}
                  <div className="mt-6 p-3 bg-[var(--surface)] border border-[var(--border)] rounded-sm">
                    <span className="font-mono text-[9px] text-[var(--muted)] uppercase tracking-wider block mb-2">
                      {abstractSchematics[({ "mobile-development": 2, "web-applications": 1 } as Record<string, number>)[service.id] ?? i]?.schema}
                    </span>
                    {abstractSchematics[({ "mobile-development": 2, "web-applications": 1 } as Record<string, number>)[service.id] ?? i]?.diagram}
                  </div>
                </div>

                {/* Details list */}
                <div className="lg:col-span-5 lg:col-start-7 flex flex-col justify-center">
                  <ul className="flex flex-col gap-2.5">
                    {service.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-[length:var(--text-sm)] text-[var(--muted)] flex items-start gap-3"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-[var(--space-section)] bg-[var(--surface)]">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-[length:var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              Have a project in mind?
            </h2>
            <p className="mt-4 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
              We'd like to hear about what you're building and how we can help.
            </p>
            <div className="mt-8">
              <Button href="/contact" variant="primary">
                Start a conversation
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
