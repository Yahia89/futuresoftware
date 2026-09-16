export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      {eyebrow && (
        <p className="font-mono text-[length:var(--text-xs)] uppercase tracking-[0.1em] text-[var(--muted)] mb-4">
          {eyebrow}
        </p>
      )}
      <h2 className="text-[length:var(--text-3xl)] font-medium tracking-[-0.025em] leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[length:var(--text-lg)] text-[var(--muted)] leading-[1.5] max-w-xl">
          {description}
        </p>
      )}
    </div>
  );
}
