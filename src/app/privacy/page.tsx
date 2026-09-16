import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container } from "@/components/ui/container";
import { company } from "@/content/company";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <PageStructuredData path="/privacy" />
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                Legal & Trust
              </p>
            </div>

            <h1 className="text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              Privacy Policy
            </h1>
            <p className="mt-4 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.55]">
              This page explains how project inquiries and browsing information are handled on the Future Software website.
            </p>
          </div>

          <div className="mt-12 max-w-3xl border-t border-[var(--border)] pt-8 flex flex-col gap-10">
            {/* Section 1 */}
            <div>
              <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                1. Information We Collect
              </h2>
              <p className="text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                Inquiry fields are handled in your browser. When email contact is available, you can transfer your name, email, company, and message to a draft in your email application. This website does not automatically send or store the form contents. We do not include advertising trackers or behavioral profiling scripts.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                2. How We Use Your Information
              </h2>
              <p className="text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                If you choose to email us, we use the information you share to:
              </p>
              <ul className="mt-3 flex flex-col gap-2 pl-4">
                {[
                  "Evaluate your project requirements and determine technical feasibility",
                  "Communicate directly with you regarding your inquiry",
                  "Prepare proposals, non-disclosure agreements, and contract documents upon mutual agreement",
                ].map((item) => (
                  <li key={item} className="text-[length:var(--text-sm)] text-[var(--muted)] list-disc">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                Email communications are also processed by the email services involved in sending and receiving them. Please avoid including sensitive personal information or credentials in an initial inquiry.
              </p>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                3. Confidentiality & Client Intellectual Property
              </h2>
              <p className="text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                Software projects can involve confidential operations and intellectual property. Discuss confidentiality requirements with us before sharing source code, private records, or proprietary system details.
              </p>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                4. Data Security & Storage
              </h2>
              <p className="text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                The public website uses HTTPS. Hosting infrastructure may process ordinary request information, such as an IP address, requested page, and browser information, to serve and protect the site. The inquiry form does not write your message to browser storage or website logs.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                5. Contact Regarding Privacy
              </h2>
              <p className="text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                For questions about this policy or deletion of inquiry data, see the current contact information below.
              </p>
              <div className="mt-4 p-4 rounded-sm bg-[var(--surface-subtle)] border border-[var(--border)] font-mono text-[length:var(--text-xs)]">
                <p className="font-medium text-[var(--foreground)]">{company.legalName}</p>
                <p className="text-[var(--muted)] mt-1">{company.location}, United States</p>
                <p className="text-[var(--muted)] mt-1">{process.env.CONTACT_EMAIL ? "Email contact is available through our " : "Contact delivery is not available yet. Check the current status on our "}<a href="/contact" className="underline hover:text-[var(--foreground)]">contact page</a>.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
