import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { caseStudies } from "@/content/company";
import { notFound } from "next/navigation";

const study = caseStudies.find((c) => c.slug === "future-transportation");

export const metadata: Metadata = {
  title: "Future Transportation — Case Study",
  description:
    "How we built a connected transportation operations platform — dispatch, driver workflows, trip management, and mobile tools — for a real operating NEMT provider.",
};

export default function FutureTransportationPage() {
  if (!study) return notFound();

  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl stagger-in">
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Case Study
            </p>
            <h1 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              Building the operating system behind a transportation business.
            </h1>
            <p className="mt-5 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55] max-w-xl">
              {study.summary}
            </p>
          </div>

          {/* Metadata row */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[var(--border)] pt-8">
            {[
              { label: "Industry", value: study.industry },
              { label: "Engagement", value: study.engagement },
              { label: "Platforms", value: study.platforms.join(", ") },
              { label: "Status", value: study.status },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-1">
                  {item.label}
                </p>
                <p className="text-[var(--text-sm)] font-medium">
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
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                The challenge
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="text-[var(--text-lg)] leading-[1.6]">
                Transportation operations are inherently complex. Coordinating
                trips, drivers, schedules, locations, status updates, and
                communications across an entire operation requires systems that
                work together — not a patchwork of spreadsheets, phone calls,
                and disconnected tools.
              </p>
              <p className="mt-4 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                Future Transportation LLC needed a unified platform that could
                handle the full lifecycle of their operations: from scheduling
                and dispatch through driver assignment, real-time tracking, trip
                completion, and operational reporting.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* The System */}
      <section className="py-[var(--space-section)] bg-[var(--surface)]">
        <Container>
          <div className="max-w-3xl mb-12">
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              The system
            </p>
            <h2 className="text-[var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              One platform connecting every layer of the operation.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MediaPlaceholder
              label="Future Transportation — Dispatch View"
              aspectRatio="4/3"
            />
            <MediaPlaceholder
              label="Future Transportation — Trip Management"
              aspectRatio="4/3"
            />
          </div>

          <p className="mt-10 text-[var(--text-base)] text-[var(--muted)] leading-[1.6] max-w-2xl">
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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                Mobile
              </p>
              <h2 className="text-[var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
                A driver experience designed for the road.
              </h2>
              <p className="mt-4 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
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
                className="max-w-[280px] mx-auto"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Operations */}
      <section className="py-[var(--space-section)] bg-[var(--surface)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-6">
              <MediaPlaceholder
                label="Future Transportation — Admin Dashboard"
                aspectRatio="16/10"
              />
            </div>
            <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-center">
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                Operations
              </p>
              <h2 className="text-[var(--text-2xl)] font-medium tracking-[-0.025em] leading-[1.15]">
                Complete operational visibility.
              </h2>
              <p className="mt-4 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                Dispatchers and administrators work from web interfaces that
                provide real-time visibility into fleet status, trip progress,
                scheduling, and driver management — everything needed to run the
                business.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Outcome */}
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-2xl">
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Outcome
            </p>
            <h2 className="text-[var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              Now used in live operations.
            </h2>
            <ul className="mt-6 flex flex-col gap-3">
              {[
                "Provides a unified operational system",
                "Connects mobile and administrative workflows",
                "Used daily by drivers and dispatch staff",
                "Continues to evolve alongside the business",
              ].map((item) => (
                <li
                  key={item}
                  className="text-[var(--text-base)] text-[var(--muted)] flex items-start gap-3"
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
      <section className="py-[var(--space-section)] bg-[var(--foreground)] text-[var(--background)]">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-[var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
              Building something operationally complex?
            </h2>
            <p className="mt-4 text-[var(--text-base)] opacity-60 leading-[1.6]">
              We specialize in turning complex operations into well-engineered
              software systems.
            </p>
            <div className="mt-8">
              <Button
                href="/contact"
                className="!bg-[var(--background)] !text-[var(--foreground)]"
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
