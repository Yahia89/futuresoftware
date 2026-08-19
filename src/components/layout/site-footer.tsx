import Link from "next/link";
import { Container } from "@/components/ui/container";
import { company, navigation } from "@/content/company";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] mt-auto" role="contentinfo">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Left — Identity */}
          <div className="md:col-span-5">
            <p className="font-medium text-[var(--text-base)] tracking-[-0.02em]">
              {company.name}
            </p>
            <p className="mt-2 text-[var(--text-sm)] text-[var(--muted)]">
              {company.location}
            </p>
            <p className="mt-1 text-[var(--text-sm)] text-[var(--muted)]">
              Software engineering studio
            </p>
          </div>

          {/* Center — Navigation */}
          <nav
            className="md:col-span-3"
            aria-label="Footer navigation"
          >
            <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
              Navigate
            </p>
            <ul className="flex flex-col gap-2">
              {navigation.main.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[var(--text-sm)] opacity-70 hover:opacity-100 transition-opacity duration-150 ease-[var(--ease-out)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--text-sm)] opacity-70 hover:opacity-100 transition-opacity duration-150 ease-[var(--ease-out)]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          {/* Right — CTA & Legal */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
                Work with us
              </p>
              <Link
                href="/contact"
                className="text-[var(--text-sm)] font-medium hover:opacity-70 transition-opacity duration-150 ease-[var(--ease-out)]"
              >
                Start a project →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <p className="text-[var(--text-xs)] text-[var(--muted)]">
            © {year} {company.legalName}
          </p>
          <p className="font-mono text-[10px] text-[var(--muted)] opacity-50">
            MN · {year}
          </p>
        </div>
      </Container>
    </footer>
  );
}
