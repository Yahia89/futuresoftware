import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { company } from "@/content/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Future Software LLC. We respect your confidentiality and protect your data.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl stagger-in">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                Legal & Trust
              </p>
            </div>

            <h1 className="text-[var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              Privacy Policy
            </h1>
            <p className="mt-4 text-[var(--text-lg)] text-[var(--muted)] leading-[1.55]">
              Last updated: August 2026. Future Software LLC is committed to protecting your privacy and treating client information with confidentiality and care.
            </p>
          </div>

          <div className="mt-12 max-w-3xl border-t border-[var(--border)] pt-8 flex flex-col gap-10">
            {/* Section 1 */}
            <div>
              <h2 className="text-[var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                1. Information We Collect
              </h2>
              <p className="text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                When you submit an inquiry through our contact form, we collect the details you provide: your name, business email address, company name, and your message describing the project or problem. We do not use tracking pixels, ad trackers, or third-party behavioral profiling scripts on this website.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-[var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                2. How We Use Your Information
              </h2>
              <p className="text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                We use your submitted information exclusively to:
              </p>
              <ul className="mt-3 flex flex-col gap-2 pl-4">
                {[
                  "Evaluate your project requirements and determine technical feasibility",
                  "Communicate directly with you regarding your inquiry",
                  "Prepare proposals, non-disclosure agreements, and contract documents upon mutual agreement",
                ].map((item) => (
                  <li key={item} className="text-[var(--text-sm)] text-[var(--muted)] list-disc">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                We will never sell, rent, monetize, or disclose your contact details or project descriptions to third parties.
              </p>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-[var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                3. Confidentiality & Client Intellectual Property
              </h2>
              <p className="text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                We understand that software projects often involve proprietary operations, trade secrets, and competitive workflows. We routinely execute standard Non-Disclosure Agreements (NDAs) before reviewing sensitive system architectures, databases, or source code.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-[var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                4. Data Security & Storage
              </h2>
              <p className="text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                All data transmitted through our website is encrypted in transit using industry-standard TLS encryption. Direct engineering communications and inquiry records are stored securely with strict access control limited to authorized studio principals.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-[var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                5. Contact Regarding Privacy
              </h2>
              <p className="text-[var(--text-base)] text-[var(--muted)] leading-[1.6]">
                If you have questions about this policy or wish to request the deletion of your inquiry data, please contact us directly:
              </p>
              <div className="mt-4 p-4 rounded-sm bg-[var(--surface-subtle)] border border-[var(--border)] font-mono text-[var(--text-xs)]">
                <p className="font-medium text-[var(--foreground)]">{company.legalName}</p>
                <p className="text-[var(--muted)] mt-1">{company.location}, United States</p>
                <p className="text-[var(--muted)] mt-1">Direct inquiries via <a href="/contact" className="underline hover:text-[var(--foreground)]">contact form</a></p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
