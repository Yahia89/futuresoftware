"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { preload } from "react-dom";
import type { FieldRenderer } from "./renderer";
import styles from "./hero-field.module.css";

export function HeroField({ interactive, className = "", style }: {
  interactive: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  // Emit the home-only resource hint during server rendering so the poster
  // can arrive before CSS discovers its background-image declaration.
  preload("/visuals/printed-signal.webp", { as: "image", fetchPriority: "high" });
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<FieldRenderer | null>(null);
  const syncRef = useRef<() => void>(() => {});
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    let disposed = false;
    let started = false;
    let visible = false;
    let failed = false;
    let idleId = 0;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      if (disposed) return;
      const state = failed ? "unavailable" : motion.matches ? "reduced" : pausedRef.current ? "paused" : document.hidden ? "hidden" : !visible ? "offscreen" : "playing";
      container.dataset.playback = state;
      rendererRef.current?.setPlayback(state === "playing");
      if (state === "playing" && !started) schedule();
    };

    const initialize = async () => {
      idleId = 0;
      timerId = undefined;
      if (disposed || motion.matches || document.hidden || !visible || pausedRef.current) {
        started = false;
        return;
      }
      if (!("gpu" in navigator) || !navigator.gpu) { failed = true; sync(); return; }
      try {
        const { createFieldRenderer } = await import("./renderer");
        if (disposed || motion.matches || document.hidden || !visible || pausedRef.current) { started = false; return; }
        const renderer = await createFieldRenderer({ canvas, container, interactive,
          onReady() {
            if (disposed) return;
            container.dataset.renderer = "webgpu";
            setReady(true);
          },
          onFallback() {
            if (disposed) return;
            failed = true;
            container.dataset.renderer = "static";
            setReady(false);
            sync();
          },
        });
        if (disposed) { renderer.dispose(); return; }
        rendererRef.current = renderer;
        sync();
      } catch (error) {
        if (process.env.NODE_ENV === "development") console.warn("Printed signal fallback:", error);
        if (disposed) return;
        failed = true;
        container.dataset.renderer = "static";
        setReady(false);
        sync();
      }
    };

    function schedule() {
      started = true;
      // Load the renderer after critical content has painted. The same material
      // poster is present before hydration and on devices without WebGPU.
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(() => void initialize(), { timeout: 800 });
      else timerId = globalThis.setTimeout(() => void initialize(), 100);
    }

    const onMotion = () => { setReduced(motion.matches); sync(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { threshold: 0.02 });
    observer.observe(container);
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", sync);
    syncRef.current = sync;
    onMotion();

    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", sync);
      if (idleId) window.cancelIdleCallback(idleId);
      if (timerId) globalThis.clearTimeout(timerId);
      rendererRef.current?.dispose();
      rendererRef.current = null;
      syncRef.current = () => {};
    };
  }, [interactive]);

  return (
    <div ref={containerRef} className={`${styles.field} ${className}`} style={style} data-renderer="static" data-field-mode="hero">
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      {ready && !reduced ? (
        <button className={styles.control} type="button" aria-pressed={paused}
          onClick={() => {
            pausedRef.current = !pausedRef.current;
            setPaused(pausedRef.current);
            syncRef.current();
          }}>
          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
            {paused ? <path d="m5 3 8 5-8 5Z" fill="currentColor" /> : <path d="M4 3h3v10H4zm5 0h3v10H9z" fill="currentColor" />}
          </svg>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      ) : null}
    </div>
  );
}
