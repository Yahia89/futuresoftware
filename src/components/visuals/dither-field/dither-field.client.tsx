import type { CSSProperties } from "react";
import type { DitherMode } from "./config";
import { HeroField } from "../hero-field/hero-field.client";
import styles from "../hero-field/hero-field.module.css";

interface DitherFieldProps {
  mode?: DitherMode;
  interactive?: boolean;
  className?: string;
  style?: CSSProperties;
}

// This adapter remains a Server Component despite the historical filename:
// shared footer/proof decoration ships no renderer JavaScript.
export function DitherField({ mode = "hero", interactive = true, className = "", style }: DitherFieldProps) {
  if (mode === "hero") return <HeroField interactive={interactive} className={className} style={style} />;
  return <div className={`${styles.field} ${styles.static} ${className}`} style={style} data-field-mode={mode} aria-hidden="true" />;
}
