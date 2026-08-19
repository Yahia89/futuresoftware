"use client";

interface MediaPlaceholderProps {
  label: string;
  aspectRatio?: string;
  className?: string;
  type?: "dispatch" | "mobile" | "operations" | "generic";
}

export function MediaPlaceholder({
  label,
  aspectRatio = "16/10",
  className = "",
  type = "dispatch",
}: MediaPlaceholderProps) {
  return (
    <div
      className={`group relative overflow-hidden rounded-sm bg-[var(--surface)] border border-[var(--border)] transition-[border-color] duration-200 ease-[var(--ease-out)] hover:border-[var(--muted)] ${className}`}
      style={{ aspectRatio }}
    >
      {/* Background technical matrix grid */}
      <div className="absolute inset-0 opacity-[0.035] bg-[radial-gradient(var(--foreground)_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Dynamic Visual Mockup Content according to type */}
      {type === "dispatch" && (
        <div className="absolute inset-4 sm:inset-6 flex flex-col justify-between transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-y-[-2px]">
          {/* Mock Header */}
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--foreground)] opacity-80" />
              <span className="font-mono text-[11px] font-medium tracking-[-0.01em]">
                DISPATCH_OPS // ACTIVE ROSTER
              </span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] text-[var(--muted)]">
              <span className="hidden sm:inline">FLEET // TWIN CITIES</span>
              <span className="px-2 py-0.5 rounded-sm bg-[var(--foreground)] text-[var(--background)] font-medium font-mono text-[9px] tracking-wider">
                LIVE OPS
              </span>
            </div>
          </div>

          {/* Mock Route / Fleet Table */}
          <div className="my-auto space-y-2 py-2">
            <div className="flex items-center justify-between p-2.5 rounded-sm bg-[var(--background)] border border-[var(--border-subtle)] text-[11px]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-[var(--muted)]">RT-402</span>
                <span className="font-medium">St. Paul ➔ Abbott Northwestern</span>
              </div>
              <span className="font-mono text-[9px] px-1.5 py-0.5 rounded-sm bg-[var(--surface-subtle)] text-[var(--foreground)] border border-[var(--border)]">
                IN TRANSIT
              </span>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-sm bg-[var(--background)] border border-[var(--border-subtle)] text-[11px]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-[var(--muted)]">RT-408</span>
                <span className="font-medium">Minneapolis ➔ Fairview Southdale</span>
              </div>
              <span className="font-mono text-[9px] px-1.5 py-0.5 rounded-sm bg-[var(--surface-subtle)] text-[var(--foreground)] border border-[var(--border)]">
                AT PICKUP
              </span>
            </div>

            <div className="hidden sm:flex items-center justify-between p-2.5 rounded-sm bg-[var(--background)] border border-[var(--border-subtle)] text-[11px]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-[var(--muted)]">RT-415</span>
                <span className="font-medium">Bloomington ➔ HCMC Clinic</span>
              </div>
              <span className="font-mono text-[9px] px-1.5 py-0.5 rounded-sm bg-[var(--surface-subtle)] text-[var(--muted)] border border-[var(--border-subtle)]">
                ASSIGNED
              </span>
            </div>
          </div>

          {/* Mock Status Bar */}
          <div className="flex items-center justify-between pt-2 border-t border-[var(--border)] font-mono text-[10px] text-[var(--muted)]">
            <span>DISPATCH SYNC: STORE & FORWARD</span>
            <span>DATA STORE: POSTGRESQL</span>
          </div>
        </div>
      )}

      {type === "mobile" && (
        <div className="absolute inset-3 sm:inset-4 flex flex-col justify-between p-4 bg-[var(--background)] rounded-sm border border-[var(--border)] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-y-[-2px]">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
            <span className="font-mono text-[10px] font-medium">DRIVER WORKFLOW</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)]" />
          </div>
          <div className="my-auto space-y-3">
            <div className="p-3 bg-[var(--surface)] rounded-sm">
              <span className="font-mono text-[9px] text-[var(--muted)] uppercase tracking-wider">Scheduled Pickup</span>
              <p className="text-[12px] font-medium mt-0.5">824 Marquette Ave, Minneapolis</p>
              <p className="text-[10px] text-[var(--muted)] mt-1">Passenger: Scheduled NEMT · Wheelchair Access</p>
            </div>
            <div className="flex gap-2">
              <span className="flex-1 py-1.5 text-center text-[10px] font-medium rounded-sm bg-[var(--foreground)] text-[var(--background)]">
                Arrived
              </span>
              <span className="flex-1 py-1.5 text-center text-[10px] font-medium rounded-sm border border-[var(--border)]">
                Navigate
              </span>
            </div>
          </div>
          <div className="font-mono text-[9px] text-[var(--muted)] flex justify-between">
            <span>OFFLINE CACHE: READY</span>
            <span>SHIFT LOG: VERIFIED</span>
          </div>
        </div>
      )}

      {type === "operations" && (
        <div className="absolute inset-4 sm:inset-6 flex flex-col justify-between transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-y-[-2px]">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">Admin Operations</span>
            <span className="font-mono text-[10px]">RECONCILIATION // AUDIT</span>
          </div>
          <div className="grid grid-cols-2 gap-3 my-auto">
            <div className="p-3 bg-[var(--background)] border border-[var(--border-subtle)] rounded-sm">
              <span className="font-mono text-[9px] text-[var(--muted)]">ROUTE DISPATCH</span>
              <p className="text-[13px] font-medium mt-1">Multi-Depot Sync</p>
            </div>
            <div className="p-3 bg-[var(--background)] border border-[var(--border-subtle)] rounded-sm">
              <span className="font-mono text-[9px] text-[var(--muted)]">COMPLIANCE</span>
              <p className="text-[13px] font-medium mt-1">Audit Trail Active</p>
            </div>
          </div>
          <div className="font-mono text-[9px] text-[var(--muted)] flex justify-between">
            <span>DATA BUS: EVENT-DRIVEN</span>
            <span>STATUS: SYNCHRONIZED</span>
          </div>
        </div>
      )}

      {type === "generic" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-[var(--text-xs)] text-[var(--muted)] tracking-[0.05em] text-center px-4">
            {label}
          </span>
        </div>
      )}

      {/* Dither pattern overlay — softly resolves on hover */}
      <div className="absolute inset-0 bg-[radial-gradient(var(--foreground)_1px,transparent_1px)] [background-size:6px_6px] opacity-15 transition-opacity duration-300 ease-[var(--ease-out)] group-hover:opacity-5 pointer-events-none" />

      {/* Corner coordinate annotations */}
      <span className="absolute top-2 left-2 font-mono text-[9px] text-[var(--muted)] opacity-40 select-none">
        00:00
      </span>
      <span className="absolute top-2 right-2 font-mono text-[9px] text-[var(--muted)] opacity-40 select-none">
        {aspectRatio.replace("/", "×")}
      </span>

      {/* Bottom hairline */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />
    </div>
  );
}
