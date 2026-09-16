import Link from "next/link";

export function Button({ href, children, variant = "primary", className = "", ...props }: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "inverse";
  className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  return <Link href={href} className={`button btn-${variant} select-none px-6 py-3 text-[length:var(--text-sm)] tracking-[-0.01em] ${className}`} {...props}>{children}</Link>;
}

export function LinkArrow({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <Link href={href} className={`link-arrow ${className}`}><span>{children}</span><span aria-hidden="true">→</span></Link>;
}
