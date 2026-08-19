import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/contact/contact-form.client";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us what you're trying to build. We typically respond within one business day.",
};

export default function ContactPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Left */}
            <div className="lg:col-span-5 stagger-in">
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                Contact
              </p>
              <h1 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
                Tell us what you're trying to build.
              </h1>
              <p className="mt-5 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55]">
                Describe the problem, the system, or the idea. We'll let you
                know if we can help — and how.
              </p>
              <div className="mt-12 flex flex-col gap-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-1">
                    Location
                  </p>
                  <p className="text-[var(--text-sm)]">Minnesota</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)] mb-1">
                    Response time
                  </p>
                  <p className="text-[var(--text-sm)]">
                    Typically within one business day
                  </p>
                </div>
              </div>
            </div>

            {/* Right — Form */}
            <div className="lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
