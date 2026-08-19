export function MediaPlaceholder({
  label,
  aspectRatio = "16/10",
  className = "",
}: {
  label: string;
  aspectRatio?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-sm bg-[var(--surface)] border border-[var(--border)] ${className}`}
      style={{ aspectRatio }}
    >
      {/* Grid scaffold — intentionally designed placeholder */}
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-px opacity-[0.06]">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="bg-[var(--foreground)]" />
        ))}
      </div>

      {/* Corner coordinates — technical personality */}
      <span className="absolute top-3 left-3 font-mono text-[10px] text-[var(--muted)] opacity-60">
        00:00
      </span>
      <span className="absolute top-3 right-3 font-mono text-[10px] text-[var(--muted)] opacity-60">
        {aspectRatio.replace("/", "×")}
      </span>

      {/* Label */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-mono text-[var(--text-xs)] text-[var(--muted)] tracking-[0.05em] text-center px-4">
          {label}
        </span>
      </div>

      {/* Bottom border detail */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--muted)] to-transparent opacity-20" />
    </div>
  );
}
