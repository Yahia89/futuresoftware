import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { SystemFlowDiagram } from "@/components/visuals/system-flow-diagram.client";
import { caseStudies } from "@/content/company";
import { notFound } from "next/navigation";

const study = caseStudies.find((c) => c.slug === "future-transportation");

export const metadata = pageMetadata("/work/future-transportation");

export default function FutureTransportationPage() {
  if (!study) return notFound();

  return (
    <div className="pt-[var(--header-height)]">
      <PageStructuredData path="/work/future-transportation" />
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                Case Study
              </p>
            </div>

            <h1 className="text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              Building the operating system behind an active transportation fleet.
            </h1>
            <p className="mt-5 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
              Future Software originated directly from our sister company, Future Transportation LLC. Rather than speculating on software requirements from the outside, we engineered a connected operations platform from inside a live non-emergency medical transportation business.
            </p>
          </div>

          {/* Metadata row */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[var(--border)] pt-8">
            {[
              { label: "Operating Entity", value: study.client },
              { label: "Relationship", value: study.relationship },
              { label: "Platforms", value: study.platforms.join(", ") },
              { label: "Status", value: study.status },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-1">
                  {item.label}
                </p>
                <p className="text-[length:var(--text-sm)] font-medium">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* The Challenge */}
      <section className="pb-[var(--space-section)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                The challenge
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="text-[length:var(--text-lg)] leading-[1.6]">
                Transportation operations are inherently complex. Coordinating
                trips, drivers, schedules, locations, status updates, and
                communications across an entire operation requires systems that
                work together — not a patchwork of spreadsheets, phone calls,
                and disconnected tools.
              </p>
              <p className="mt-4 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                Future Transportation LLC needed a unified platform that could
                handle the full lifecycle of their operations: from scheduling
                and dispatch through driver assignment, real-time tracking, trip
                completion, and operational reporting.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* System Flow Diagram */}
      <section className="py-[var(--space-section)] bg-[var(--surface-subtle)] border-y border-[var(--border)]">
        <Container>
          <SystemFlowDiagram />
        </Container>
      </section>

      {/* The System */}
      <section className="py-[var(--space-section)] bg-[var(--surface)]">
        <Container>
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              The system
            </p>
            <h2 className="text-[length:var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              One platform connecting every layer of the operation.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MediaPlaceholder
              label="Future Transportation — Connected Dispatch Engine"
              aspectRatio="4/3"
              type="dispatch"
            />
            <MediaPlaceholder
              label="Future Transportation — Admin Operations Console"
              aspectRatio="4/3"
              type="operations"
            />
          </div>

          <p className="mt-10 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6] max-w-2xl">
            The platform brings dispatch, driver workflows, trip operations,
            scheduling, communications, and operational administration into a
            single connected system. Administrative staff manage operations
            through web interfaces. Drivers work through native mobile
            applications designed around the realities of being on the road.
          </p>
        </Container>
      </section>

      {/* Mobile */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                Mobile
              </p>
              <h2 className="text-[length:var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
                A driver experience designed for the road.
              </h2>
              <p className="mt-4 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                iOS and Android applications give drivers everything they need:
                trip details, navigation, status updates, and communication — all
                built around the actual workflow of completing trips, not a
                simplified consumer experience.
              </p>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <MediaPlaceholder
                label="Future Transportation — Driver Mobile App"
                aspectRatio="9/16"
                type="mobile"
                className="max-w-[280px] mx-auto shadow-sm"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Outcome */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-2xl">
            <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Outcome
            </p>
            <h2 className="text-[length:var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              Now used in live operations.
            </h2>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Provides a unified operational system connecting web dispatch and mobile field apps",
                "Connects dispatch decisions with driver trip details and status updates",
                "Used daily by dispatch staff and drivers handling patient transportation across Minnesota",
                "Direct continuous feedback loop between operational drivers and the engineering studio",
              ].map((item) => (
                <li
                  key={item}
                  className="text-[length:var(--text-base)] text-[var(--muted)] flex items-start gap-3"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--foreground)] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="ink-panel py-[var(--space-section)] bg-[var(--foreground)] text-[var(--background)]">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-[length:var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              Building something operationally complex?
            </h2>
            <p className="mt-4 text-[length:var(--text-base)] text-[var(--on-ink-secondary)] leading-[1.6]">
              We specialize in turning complex operations into well-engineered
              software systems.
            </p>
            <div className="mt-8">
              <Button
                href="/contact"
                variant="inverse"
              >
                Start a conversation
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
