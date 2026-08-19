export const ditherConfig = {
  /** Max device pixel ratio to render at — capped for performance */
  maxDpr: 1.5,

  /** Shader resolution scale factor (1.0 = full, 0.5 = half) */
  resolutionScale: 0.75,

  /** Resolution scale on mobile */
  mobileResolutionScale: 0.5,

  /** Mobile breakpoint in px */
  mobileBreakpoint: 768,

  /** Whether to respond to pointer movement */
  pointerEnabled: true,

  /** Fade-in duration for pointer activity in seconds */
  pointerFadeIn: 0.5,
} as const;
