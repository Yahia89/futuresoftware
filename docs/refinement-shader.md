# Printed signal: implementation and verification

The hero is now a progressive WebGPU material built with the project's stable vgpu 0.5.0 dependency. It preserves the paper/ink editorial direction, adds scarce rust and ultramarine seams, and gives the continuous field a shallow print relief. The production proof and footer use quiet server-rendered static material; they do not create GPU contexts or animation loops.

## Baseline and design decision

| Before | After | Why |
| --- | --- | --- |
| Three eager WebGL contexts; the expensive shader shipped with the shared footer | One visible hero renderer, dynamically imported | Keep application content responsive and remove offscreen startup work |
| Five full warped-field evaluations per fragment for finite-difference relief | One field evaluation with hardware derivatives | Relief retains depth with much less repeated shader work |
| A frame loop kept scheduling while hidden or offscreen | Cancelled frame scheduling, with independent visibility and intersection state | Hidden and offscreen work actually stops |
| Per-frame spring coefficients and an explicit radial wake | Time-based spring with directional field compression | Preserve physical continuity without a cursor ring |
| No usable JavaScript-enabled fallback after context failure | A deterministic 21 KB lossless material poster | Missing WebGPU and reduced motion retain a deliberate composition |
| Resampled Bayer pixels created moire at narrow widths | Poster uses native pixel sizing and a separate edge mask | The print lattice stays crisp; narrow frames crop the material |

The baseline homepage mobile Lighthouse performance was 63, with a 2,226 ms startup task in a shared chunk. Its steady desktop requestAnimationFrame cadence was healthy, so the change addresses initialization cost and lifecycle correctness rather than claiming the old renderer had a low steady frame rate. The complete Lighthouse comparison is recorded by the site's audit harness separately.

## Architecture

- `dither-field/dither-field.client.tsx` preserves the existing import/API and is now a Server Component despite the historical filename. Only its hero branch instantiates the small client island.
- `hero-field.client.tsx` owns intersection/document visibility, reduced motion, browser-idle loading, and the accessible pause/play control. No React updates occur for animation frames or pointer movement.
- `renderer.ts` owns the GPU device, surface, uniform updates, one-pass submission, resize observer, and resource disposal. Pipeline warmup uses the exact surface format signature: the installed vgpu 0.5.0 runtime rejects passing a surface to compilation outside a live frame despite the bundled guide showing that shorthand.
- `field.wgsl` defines the slowly evolving scalar field and directional pointer compression; `relief.wgsl` derives normals; `dither.wgsl` defines actual Bayer 4/8 thresholds and six-tone quantization; `composite.wgsl` maps the palette and dissolves edges.
- `pointer.ts` implements the skill's mass 1 / stiffness 100 / damping 10 spring with stable substeps, velocity clamping, and decay. Touch scrolling does not feed this pointer system.
- `quality.ts` starts desktop at high and narrow/coarse-pointer devices at medium. Rendering is intentionally capped at 30 fps. Three active seconds below 24 presented fps downgrade one tier; no automatic upgrades or oscillation. DPR caps are 1.5 / 1 / 0.75; low also removes a noise octave and reduces relief.
- `scripts/render-field.mjs` regenerates the deterministic WebP poster and both Bayer study images from the same WGSL with a real Metal adapter. Native-pixel poster cropping is intentional; it is not identical framing to the responsive live field.

The lazy renderer chunk measured 148,218 bytes before transfer compression and 48,569 bytes gzip on the first production build. The poster is 21,166 bytes. Subsequent tiny lifecycle guards can alter the chunk filename or size slightly.

## Verification

All four WGSL modules passed `vgpu check --require-validation` using Metal. Fixed-time GPU readback produced exactly six base tones plus two conditional accent colors, with byte-identical repeat renders, zero GPU errors, and visually reviewed Bayer 4/8 images. Bayer 8 was chosen for its finer tonal transitions. The lattice is independent of time; only the signal beneath it changes.

Production browser validation used Chrome 152 on macOS/Metal through Argent. Unsupported emulation controls (viewport, DPR, media preference, and pre-load instrumentation) used an isolated CDP helper under the ignored audit directory. Captures and recorded results are in `.audit/refine/shader/`.

| Check | Observed result |
| --- | --- |
| Continuous desktop observation | 67.832 seconds, 2,024 GPU submissions, 29.84 fps; median 33.3 ms, p95 34.3 ms, p99 48.9 ms; no runtime errors |
| Visual progression | Captures at 0, 24, and 68 seconds show slow continuous deformation with fixed print marks and no reset or obvious short loop |
| Pause / keyboard resume | No submissions over 1.5 seconds paused; Space resumes; pressed state and accessible action name update |
| Offscreen | No submissions over 1.5 seconds with the hero below the viewport; scroll back resumes |
| Hidden tab | Submission count remained 2,465 throughout an 18.696-second hidden interval |
| Initial reduced motion at 768 × 1024 | Zero GPU devices, zero submissions, no renderer chunk fetched; crisp static material |
| WebGPU unavailable at 390 × 844, DPR 2 | Deliberate static material, zero devices/submissions/runtime errors |
| Adapter returns null | Deliberate static material, zero devices/submissions/runtime errors |
| Touch emulation at 390 × 844, DPR 2 | Medium tier with DPR capped at 1; scrolling works; no touch-driven wake |
| Desktop at 1440 × 900, DPR 2 | High tier, buffer 812 × 789 at the 1.5 DPR cap |
| Pointer sweep | Continuous local compression without an explicit ring; no jump on entry |
| Navigate to Services | One device created, one destroyed, zero remaining canvases, zero subsequent GPU submissions, zero runtime errors |

Pure policy checks also verified that an intentional 30 fps cap does not downgrade, sustained 20 fps does downgrade, tier changes are monotonic, and the spring/wake settle to their targets. TypeScript validation passed after the final lifecycle guards. Those guards recheck hidden/offscreen/paused state after the dynamic import, reject an undefined GPU capability before fetching the renderer, and dispose the device immediately on asynchronous rendering failure. The final site build and route-level checks are owned by the main refinement audit.

These are local production-server and emulated-touch results, not physical mobile thermal, battery, production deployment, or real-user Core Web Vitals measurements. No wattage/thermal claim is made from frame cadence. The owned Chromium process, its scoped Argent transport, and the temporary development server were stopped before timed Lighthouse runs.
