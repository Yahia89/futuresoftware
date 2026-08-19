"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Container } from "@/components/ui/container";
import { navigation, company } from "@/content/company";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Track scroll for subtle header state change
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color] duration-200 ease-[var(--ease-out)] ${
        scrolled
          ? "bg-[var(--background)]/95 backdrop-blur-sm border-b border-[var(--border)]"
          : "bg-transparent border-b border-transparent"
      }`}
      style={{ height: "var(--header-height)" }}
    >
      <Container className="h-full flex items-center justify-between">
        {/* Wordmark */}
        <Link
          href="/"
          className="font-medium text-[var(--text-sm)] tracking-[-0.02em] select-none"
        >
          {company.name}
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {navigation.main.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[var(--text-sm)] tracking-[-0.01em] transition-opacity duration-150 ease-[var(--ease-out)] ${
                pathname === item.href || pathname.startsWith(item.href + "/")
                  ? "opacity-100"
                  : "opacity-50 hover:opacity-80"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={navigation.cta.href}
            className="text-[var(--text-sm)] tracking-[-0.01em] bg-[var(--foreground)] text-[var(--background)] px-4 py-2 rounded-sm transition-transform duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97]"
          >
            {navigation.cta.label}
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden p-2 -mr-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <div className="w-5 flex flex-col gap-[5px]">
            <span
              className={`block h-px bg-current transition-transform duration-200 ease-[var(--ease-out)] origin-center ${
                mobileOpen ? "rotate-45 translate-y-[3px]" : ""
              }`}
            />
            <span
              className={`block h-px bg-current transition-transform duration-200 ease-[var(--ease-out)] origin-center ${
                mobileOpen ? "-rotate-45 -translate-y-[3px]" : ""
              }`}
            />
          </div>
        </button>
      </Container>

      {/* Mobile Navigation */}
      <div
        id="mobile-nav"
        className={`md:hidden fixed inset-0 top-[var(--header-height)] bg-[var(--background)] transition-opacity duration-200 ease-[var(--ease-out)] ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <Container className="pt-8 flex flex-col gap-6">
          {navigation.main.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[var(--text-2xl)] font-medium tracking-[-0.025em] ${
                pathname === item.href
                  ? "opacity-100"
                  : "opacity-50"
              }`}
              tabIndex={mobileOpen ? 0 : -1}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-[var(--border)]">
            <Link
              href={navigation.cta.href}
              className="text-[var(--text-lg)] font-medium"
              tabIndex={mobileOpen ? 0 : -1}
            >
              {navigation.cta.label}
            </Link>
          </div>
        </Container>
      </div>
    </header>
  );
}
