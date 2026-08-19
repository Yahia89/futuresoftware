import Link from "next/link";

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium transition-transform 160ms ease-out active:scale-[0.97] select-none";

  const variants = {
    primary:
      "bg-[var(--foreground)] text-[var(--background)] px-6 py-3 rounded-sm text-[var(--text-sm)] tracking-[-0.01em] hover:opacity-90",
    secondary:
      "border border-[var(--border)] px-6 py-3 rounded-sm text-[var(--text-sm)] tracking-[-0.01em] hover:border-[var(--muted)]",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type="button">
      {children}
    </button>
  );
}

export function LinkArrow({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 font-medium text-[var(--text-sm)] tracking-[-0.01em] ${className}`}
    >
      {children}
      <span
        className="inline-block transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1"
        aria-hidden="true"
      >
        →
      </span>
    </Link>
  );
}
