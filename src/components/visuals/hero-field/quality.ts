export type Quality = "high" | "medium" | "low";

export const qualitySettings = {
  high: { dpr: 1.5, detail: 1 },
  medium: { dpr: 1, detail: 0.75 },
  low: { dpr: 0.75, detail: 0.35 },
} as const;

export function nextQuality(tier: Quality): Quality {
  return tier === "high" ? "medium" : "low";
}

/** Presented-frame monitor adapted from vgpu's adaptive-quality guidance.
 * This workload deliberately targets 30 fps; a 60/120 Hz display is irrelevant.
 * Three seconds below 80% of that cap justifies one downgrade; gaps reset it.
 */
export function createFrameHealth() {
  let duration = 0;
  let frames = 0;
  return {
    reset() { duration = 0; frames = 0; },
    record(delta: number) {
      if (delta <= 0 || delta > 250) { duration = 0; frames = 0; return false; }
      duration += delta;
      frames++;
      if (duration < 3000) return false;
      const unhealthy = frames / (duration / 1000) < 24;
      duration = 0;
      frames = 0;
      return unhealthy;
    },
  };
}
