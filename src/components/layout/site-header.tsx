"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/container";
import { navigation, company } from "@/content/company";

export function SiteHeader() {
  const pathname = usePathname();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => { dialogRef.current?.close(); }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (desktop.matches) dialogRef.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [mobileOpen]);

  function closeMenu() { dialogRef.current?.close(); }

  return (
    <header className="site-header">
      <Container className="h-full flex items-center justify-between gap-6">
        <Link href="/" className="wordmark" aria-label="Future Software home">
          <span className="brand-aperture" aria-hidden="true" />
          <span translate="no">{company.name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navigation.main.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link" aria-current={isActive(item.href) ? "page" : undefined}>{item.label}</Link>
          ))}
          <Link href={navigation.cta.href} className="btn-primary button px-4 py-2 text-[length:var(--text-sm)]" aria-current={pathname === "/contact" ? "page" : undefined}>{navigation.cta.label}</Link>
        </nav>
        <button ref={triggerRef} type="button" className="menu-trigger md:hidden" aria-label="Open menu" aria-expanded={mobileOpen} aria-controls="mobile-nav" aria-haspopup="dialog"
          onClick={() => { dialogRef.current?.showModal(); setMobileOpen(true); }}>
          <span>Menu</span>
          <svg className="ml-2 inline-block" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M2 5h12M2 11h12" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        </button>
      </Container>
      <dialog ref={dialogRef} id="mobile-nav" className="mobile-nav" aria-label="Site navigation"
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const controls = event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
        }}
        onClose={() => { setMobileOpen(false); triggerRef.current?.focus({ preventScroll: true }); }}>
        <div className="mobile-nav-top">
          <span className="wordmark" translate="no">{company.name}</span>
          <button type="button" className="menu-trigger" onClick={closeMenu} aria-label="Close menu">Close <svg className="ml-2 inline-block" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>
        </div>
        <nav aria-label="Mobile navigation" className="mobile-nav-links">
          {navigation.main.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={closeMenu} aria-current={isActive(item.href) ? "page" : undefined}>
              <span className="mobile-nav-index" aria-hidden="true">0{index + 1}</span>{item.label}<span className="ml-auto text-[length:var(--text-xl)]" aria-hidden="true">↗</span>
            </Link>
          ))}
          <Link href={navigation.cta.href} onClick={closeMenu} aria-current={pathname === "/contact" ? "page" : undefined}>{navigation.cta.label}<span className="ml-auto" aria-hidden="true">↗</span></Link>
        </nav>
        <p className="mobile-nav-note">Independent software studio · Minnesota</p>
      </dialog>
      <noscript><nav className="no-js-nav" aria-label="Mobile navigation">{navigation.main.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}<a href="/contact">Contact</a></nav></noscript>
    </header>
  );
}
