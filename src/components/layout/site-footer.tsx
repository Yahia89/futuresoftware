import Link from "next/link";
import { Container } from "@/components/ui/container";
import { company, navigation } from "@/content/company";
import { DitherField } from "@/components/visuals/dither-field/dither-field.client";
import { CurrentYear } from "@/components/ui/current-year.client";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-[var(--border)] mt-auto overflow-hidden" role="contentinfo">
      {/* A quiet static print closes the page without consuming GPU time. */}
      <div aria-hidden="true" className="absolute right-0 bottom-0 top-0 w-full md:w-1/2 opacity-[0.08] pointer-events-none">
        <DitherField mode="footer" className="w-full h-full" />
      </div>

      <Container className="relative z-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Left — Identity */}
          <div className="md:col-span-5">
            <p className="font-medium text-[length:var(--text-base)] tracking-[-0.02em]">
              {company.name}
            </p>
            <p className="mt-2 text-[length:var(--text-sm)] text-[var(--muted)]">
              {company.location}
            </p>
            <p className="mt-1 text-[length:var(--text-sm)] text-[var(--muted)]">
              Software engineering studio
            </p>
            <p className="mt-4 font-mono text-[11px] text-[var(--muted)] tracking-[0.05em]">
              MINNESOTA · EST. {company.founded}
            </p>
          </div>

          {/* Center Left — Navigation */}
          <nav
            className="md:col-span-3"
            aria-label="Footer navigation"
          >
            <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Navigate
            </p>
            <ul className="flex flex-col gap-2">
              {navigation.main.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[length:var(--text-sm)] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-150 ease-[var(--ease-out)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[length:var(--text-sm)] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-150 ease-[var(--ease-out)]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Center Right — Trust & Compliance */}
          <div className="md:col-span-2">
            <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Trust & Legal
            </p>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/capabilities"
                  className="text-[length:var(--text-sm)] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-150 ease-[var(--ease-out)]"
                >
                  Capabilities
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-[length:var(--text-sm)] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-150 ease-[var(--ease-out)]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/accessibility"
                  className="text-[length:var(--text-sm)] text-[var(--muted)] hover:text-[var(--foreground)] transition-colors duration-150 ease-[var(--ease-out)]"
                >
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>

          {/* Right — CTA & Model */}
          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                Work with us
              </p>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1 text-[length:var(--text-sm)] font-medium hover:text-[var(--accent-deep)] transition-colors duration-150 ease-[var(--ease-out)]"
              >
                <span>Start a project</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-150 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-1 motion-reduce:transform-none">→</span>
              </Link>
            </div>
            <div className="mt-8 md:mt-0">
              <p className="font-mono text-[11px] text-[var(--muted)]">
                Independent · Production Studio
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <p className="text-[length:var(--text-xs)] text-[var(--muted)]">
            © <CurrentYear initialYear={year} /> {company.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-[var(--muted)]">
              Made for the real world.
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
