import { pageMetadata } from "@/lib/metadata";
import { PageStructuredData } from "@/components/seo/page-structured-data";
import { Container } from "@/components/ui/container";
import { company } from "@/content/company";

export const metadata = pageMetadata("/accessibility");

export default function AccessibilityPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <PageStructuredData path="/accessibility" />
      <section className="py-[var(--space-section)]">
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)]">
                Compliance & Inclusivity
              </p>
            </div>

            <h1 className="text-[length:var(--text-4xl)] font-medium tracking-[-0.03em] leading-[1.08]">
              Accessibility Statement
            </h1>
            <p className="mt-4 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.55]">
              Future Software is committed to ensuring digital accessibility for people of all abilities. We build software engineered for the real world — which means designing interfaces that are accessible, resilient, and usable by everyone.
            </p>
          </div>

          <div className="mt-12 max-w-3xl border-t border-[var(--border)] pt-8 flex flex-col gap-10">
            {/* Section 1 */}
            <div>
              <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                1. Standards & Conformance
              </h2>
              <p className="text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                We aim to meet the Web Content Accessibility Guidelines (WCAG) Level AA. We review contrast, keyboard navigation, responsive layouts, and reduced-motion behavior, and continue to improve the site as issues are identified. This statement is not a claim of independent certification.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                2. Key Accessibility Features Implemented
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div className="p-4 rounded-sm bg-[var(--surface-subtle)] border border-[var(--border)]">
                  <p className="font-medium text-[length:var(--text-sm)]">Keyboard Navigation</p>
                  <p className="text-[length:var(--text-xs)] text-[var(--muted)] mt-1.5 leading-[1.5]">
                    Full keyboard accessibility with visible focus rings on all interactive elements, logical tab ordering, and escape key handling.
                  </p>
                </div>

                <div className="p-4 rounded-sm bg-[var(--surface-subtle)] border border-[var(--border)]">
                  <p className="font-medium text-[length:var(--text-sm)]">Reduced Motion Support</p>
                  <p className="text-[length:var(--text-xs)] text-[var(--muted)] mt-1.5 leading-[1.5]">
                    Respects <code className="font-mono text-[11px] bg-[var(--surface)] px-1 py-0.5 rounded">prefers-reduced-motion</code> with a still computational print and without positional animations. The animated hero also has a pause control.
                  </p>
                </div>

                <div className="p-4 rounded-sm bg-[var(--surface-subtle)] border border-[var(--border)]">
                  <p className="font-medium text-[length:var(--text-sm)]">Semantic HTML Hierarchy</p>
                  <p className="text-[length:var(--text-xs)] text-[var(--muted)] mt-1.5 leading-[1.5]">
                    Structured landmark elements (<code className="font-mono text-[11px] bg-[var(--surface)] px-1 py-0.5 rounded">&lt;header&gt;</code>, <code className="font-mono text-[11px] bg-[var(--surface)] px-1 py-0.5 rounded">&lt;main&gt;</code>, <code className="font-mono text-[11px] bg-[var(--surface)] px-1 py-0.5 rounded">&lt;footer&gt;</code>) and proper single <code className="font-mono text-[11px] bg-[var(--surface)] px-1 py-0.5 rounded">&lt;h1&gt;</code> nesting.
                  </p>
                </div>

                <div className="p-4 rounded-sm bg-[var(--surface-subtle)] border border-[var(--border)]">
                  <p className="font-medium text-[length:var(--text-sm)]">Color Contrast & Typography</p>
                  <p className="text-[length:var(--text-xs)] text-[var(--muted)] mt-1.5 leading-[1.5]">
                    Tested text-to-background contrast ratios exceeding 4.5:1 for body copy and 3:1 for large headers, with responsive clamp sizing.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                3. Technical Specifications
              </h2>
              <p className="text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                Accessibility of Future Software relies on the following technologies to work with the particular combination of web browser and any assistive technologies or plugins installed on your computer:
              </p>
              <ul className="mt-3 flex flex-col gap-2 pl-4">
                {["HTML5 Semantic Markup", "WAI-ARIA specifications", "CSS3 & modern responsive layouts", "Optional WebGPU graphics with a static image fallback"].map((item) => (
                  <li key={item} className="text-[length:var(--text-sm)] text-[var(--muted)] list-disc">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-[length:var(--text-xl)] font-medium tracking-[-0.02em] mb-3">
                4. Feedback & Contact
              </h2>
              <p className="text-[length:var(--text-base)] text-[var(--muted)] leading-[1.6]">
                We welcome your feedback on the accessibility of Future Software. If you encounter accessibility barriers or need assistance accessing any information on this site, please let us know:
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
