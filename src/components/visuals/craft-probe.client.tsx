"use client";

import { useState, useEffect } from "react";

export function CraftProbe() {
  const [ticks, setTicks] = useState(0);
  const [activeParam, setActiveParam] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTicks((t) => (t + 1) % 1000);
    }, 120);
    return () => clearInterval(interval);
  }, []);

  const params = [
    { label: "DOMAIN_WARP", val: (1.6 + 0.3 * Math.sin(ticks * 0.05)).toFixed(3), unit: "rad" },
    { label: "BAYER_MATRIX", val: "8×8 (64 lvls)", unit: "ord" },
    { label: "QUANT_TONES", val: "5 LEVELS", unit: "hsl" },
    { label: "SURF_NORMAL", val: (0.75 + 0.15 * Math.cos(ticks * 0.04)).toFixed(3), unit: "vec3" },
  ];

  return (
    <div className="p-6 rounded-sm bg-[var(--background)] border border-[var(--border)] select-none">
      <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 mb-4 font-mono text-[10px] text-[var(--muted)]">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--foreground)] animate-pulse" />
          <span>GRAPHICS_PROBE // KERNEL</span>
        </span>
        <span>SYS.MONITOR</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {params.map((p, i) => {
          const isSelected = activeParam === i;
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => setActiveParam(i)}
              className={`p-3 rounded-sm text-left transition-colors duration-150 cursor-pointer border ${
                isSelected
                  ? "border-[var(--foreground)] bg-[var(--surface)]"
                  : "border-[var(--border-subtle)] hover:border-[var(--muted)]"
              }`}
            >
              <span className="font-mono text-[9px] text-[var(--muted)] block">
                {p.label}
              </span>
              <p className="font-mono text-[13px] font-medium text-[var(--foreground)] mt-1">
                {p.val}
              </p>
              <span className="font-mono text-[9px] text-[var(--muted)] opacity-60">
                [{p.unit}]
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[10px] text-[var(--muted)]">
        <span>PRECISION: HIGH_P · GLSL 1.0/3.0</span>
        <span>ZERO RUNTIME FRAMEWORK DRIFT</span>
      </div>
    </div>
  );
}
