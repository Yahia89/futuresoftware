import { effect, frame, init, surface } from "vgpu";
import { createPointer } from "./pointer";
import { createFrameHealth, nextQuality, qualitySettings, type Quality } from "./quality";
import shader from "./composite.wgsl";

export interface FieldRenderer {
  setPlayback(playing: boolean): void;
  dispose(): void;
}

interface Options {
  canvas: HTMLCanvasElement;
  container: HTMLElement;
  interactive: boolean;
  onReady(): void;
  onFallback(): void;
}

export async function createFieldRenderer(options: Options): Promise<FieldRenderer> {
  const gpu = await init({ powerPreference: "low-power" });
  try { return await initialize(gpu, options); }
  catch (error) { gpu.dispose(); throw error; }
}

async function initialize(gpu: Awaited<ReturnType<typeof init>>, { canvas, container, interactive, onReady, onFallback }: Options): Promise<FieldRenderer> {
  let disposed = false;
  let failed = false;
  let frameId = 0;
  let playing = false;
  let lastFrame = 0;
  let elapsed = 14.8;
  let ready = false;
  let quality: Quality = window.matchMedia("(pointer: coarse)").matches || container.clientWidth < 480 ? "medium" : "high";
  const pointer = createPointer();
  const health = createFrameHealth();
  const output = surface(gpu, canvas, { autoResize: false, dpr: 1, alphaMode: "opaque" });
  const material = effect(gpu, shader, { label: "Future Software / printed signal", set: {
    frame: { time: elapsed, strength: 0, pointer: [0.5, 0.5], velocity: [0, 0] },
    surface: { resolution: [1, 1], css_size: [1, 1], detail: qualitySettings[quality].detail, bayer_size: 8 },
  } });

  const stop = () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
    lastFrame = 0;
    health.reset();
    pointer.reset();
  };
  const fallback = () => {
    if (disposed || failed) return;
    failed = true;
    stop();
    onFallback();
    gpu.dispose();
  };
  const unsubscribeError = gpu.onError(fallback);
  void gpu.gpu.lost.then((info: { reason: string }) => {
    if (info.reason !== "destroyed") fallback();
  });

  function draw(delta: number) {
    if (disposed || failed) return;
    const p = pointer.step(delta);
    material.set({ frame: {
      time: elapsed,
      strength: p.strength,
      pointer: [p.x, p.y],
      velocity: [Math.max(-1.5, Math.min(1.5, p.vx)), Math.max(-1.5, Math.min(1.5, p.vy))],
    } });
    frame(gpu, (current) => current.pass(output, material));
    if (!ready) { ready = true; onReady(); }
  }

  function resize() {
    if (disposed || failed) return;
    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const settings = qualitySettings[quality];
    const dpr = Math.min(window.devicePixelRatio || 1, settings.dpr);
    output.resize([Math.round(width * dpr), Math.round(height * dpr)]);
    material.set({ surface: { resolution: output.size, css_size: [width, height], detail: settings.detail } });
    container.dataset.quality = quality;
    health.reset();
    if (ready && !playing) {
      try { draw(0); } catch { fallback(); }
    }
  }

  function tick(now: number) {
    frameId = 0;
    if (!playing || disposed || failed) return;
    const delta = lastFrame ? now - lastFrame : 1000 / 30;
    // A small tolerance avoids accidental 20 fps on a 60 Hz display.
    if (delta >= 1000 / 30 - 1) {
      lastFrame = now;
      elapsed += Math.min(delta, 50) / 1000;
      try { draw(Math.min(delta, 50) / 1000); } catch { fallback(); return; }
      if (quality !== "low" && health.record(delta)) {
        quality = nextQuality(quality);
        resize();
      }
    }
    if (playing && !disposed && !failed) frameId = requestAnimationFrame(tick);
  }

  function setPlayback(next: boolean) {
    if (disposed || failed) return;
    playing = next;
    stop();
    if (playing) frameId = requestAnimationFrame(tick);
  }

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const move = (event: PointerEvent) => {
    if (!interactive || !playing || !finePointer.matches || event.pointerType === "touch") return;
    const rect = container.getBoundingClientRect();
    pointer.move((event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  };
  const leave = () => pointer.leave();
  container.addEventListener("pointermove", move, { passive: true });
  container.addEventListener("pointerleave", leave, { passive: true });
  const observer = new ResizeObserver(resize);
  observer.observe(container);

  try {
    resize();
    // vgpu 0.5 surfaces require a live frame for target inspection. Pre-warm
    // against the surface's exact signature without acquiring its swapchain.
    await material.compile({ colors: [output.format], sampleCount: 1 });
    draw(0);
    await gpu.settled();
    if (failed) throw new Error("The material renderer could not initialize");
  } catch (error) {
    observer.disconnect();
    container.removeEventListener("pointermove", move);
    container.removeEventListener("pointerleave", leave);
    unsubscribeError();
    gpu.dispose();
    throw error;
  }

  return {
    setPlayback,
    dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      observer.disconnect();
      container.removeEventListener("pointermove", move);
      container.removeEventListener("pointerleave", leave);
      unsubscribeError();
      gpu.dispose();
    },
  };
}
