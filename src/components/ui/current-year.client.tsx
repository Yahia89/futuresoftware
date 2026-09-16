"use client";

import { useSyncExternalStore } from "react";

function currentYear() {
  return new Date().getFullYear();
}

function subscribe(onChange: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  const check = () => {
    onChange();
    const nextYear = new Date(currentYear() + 1, 0, 1).getTime();
    // Timer delays are signed 32-bit integers. Recheck at most once per day.
    timer = setTimeout(check, Math.min(nextYear - Date.now() + 1000, 86_400_000));
  };
  check();
  window.addEventListener("focus", onChange);
  return () => {
    clearTimeout(timer);
    window.removeEventListener("focus", onChange);
  };
}

export function CurrentYear({ initialYear }: { initialYear: number }) {
  const year = useSyncExternalStore(subscribe, currentYear, () => initialYear);
  return <>{year}</>;
}
