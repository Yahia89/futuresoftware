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
    "inline-flex items-center justify-center gap-2 font-medium transition-[transform,background-color,border-color,opacity] duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97] select-none cursor-pointer px-6 py-3 rounded-sm text-[var(--text-sm)] tracking-[-0.01em]";

  const variants = {
    primary: "btn-primary",
    secondary: "btn-secondary",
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
      className={`group inline-flex items-center gap-1.5 font-medium text-[var(--text-sm)] tracking-[-0.01em] transition-opacity duration-150 ease-[var(--ease-out)] hover:opacity-80 ${className}`}
    >
      <span>{children}</span>
      <span
        className="inline-block transition-transform duration-200 ease-[var(--ease-out)] md:group-hover:translate-x-1"
        aria-hidden="true"
      >
        →
      </span>
    </Link>
  );
}
