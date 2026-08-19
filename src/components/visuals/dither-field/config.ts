export type DitherMode = "hero" | "subtle" | "proof" | "footer" | "accent";

export const DITHER_MODE_MAP: Record<DitherMode, number> = {
  hero: 0,
  subtle: 1,
  proof: 2,
  footer: 3,
  accent: 4,
};

export const ditherConfig = {
  /** Max device pixel ratio to render at — capped for crispness and performance */
  maxDpr: 1.5,

  /** Shader resolution scale factor for desktop */
  resolutionScale: 0.85,

  /** Resolution scale on mobile for performance preservation */
  mobileResolutionScale: 0.65,

  /** Mobile breakpoint in px */
  mobileBreakpoint: 768,

  /** Whether pointer physics is enabled */
  pointerEnabled: true,

  /** Damping and spring stiffness constants for physical pointer movement */
  physics: {
    stiffness: 0.12,
    damping: 0.82,
    velocityDecay: 0.94,
    maxVelocity: 80.0,
  },
} as const;
