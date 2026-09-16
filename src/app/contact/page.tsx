import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact/contact-form.client";

export const metadata = pageMetadata("/contact");

export default function ContactPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <PageStructuredData path="/contact" />
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
                <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                  Contact
                </p>
              </div>

              <h1 className="text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
                Tell us what you're trying to build.
              </h1>
              <p className="mt-5 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.55]">
                Start with the problem, the people using the system, and
                what a useful outcome would look like.
              </p>
              <div className="mt-12 flex flex-col gap-6 pt-8 border-t border-[var(--border)]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-1">
                    Location
                  </p>
                  <p className="text-[length:var(--text-sm)] font-medium">Minneapolis / St. Paul, Minnesota</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-1">
                    Useful context
                  </p>
                  <p className="text-[length:var(--text-sm)] font-medium">
                    Your goals, users, and current workflow
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-1">
                    Engineering direct
                  </p>
                  <p className="text-[length:var(--text-sm)] text-[var(--muted)]">
                    No sales rep triage — conversations start directly with builders.
                  </p>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-6 lg:col-start-7">
              <div className="p-6 sm:p-8 rounded-sm bg-[var(--surface-subtle)] border border-[var(--border)]">
                <ContactForm destinationEmail={process.env.CONTACT_EMAIL} />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
