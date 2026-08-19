"use client";

import { useEffect, useRef, useCallback } from "react";
import { vertexShader, fragmentShader } from "./shaders";
import { ditherConfig, DitherMode, DITHER_MODE_MAP } from "./config";

interface DitherFieldProps {
  mode?: DitherMode;
  interactive?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function DitherField({
  mode = "hero",
  interactive = true,
  className = "",
  style,
}: DitherFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);
  const uniformsRef = useRef<Record<string, WebGLUniformLocation | null>>({});
  
  // Physical pointer state (interpolated mass)
  const pointerTarget = useRef({ x: 0, y: 0, active: 0 });
  const pointerCurrent = useRef({ x: 0, y: 0, active: 0, vx: 0, vy: 0 });
  const lastEventPos = useRef({ x: 0, y: 0, t: 0 });
  
  const startTimeRef = useRef(0);
  const isVisibleRef = useRef(true);
  const reducedMotionRef = useRef(false);

  const initGL = useCallback((canvas: HTMLCanvasElement) => {
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
    });
    if (!gl) return null;

    // Compile vertex shader
    const vs = gl.createShader(gl.VERTEX_SHADER);
    if (!vs) return null;
    gl.shaderSource(vs, vertexShader);
    gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
      console.warn("Vertex shader error:", gl.getShaderInfoLog(vs));
      return null;
    }

    // Compile fragment shader
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    if (!fs) return null;
    gl.shaderSource(fs, fragmentShader);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
      console.warn("Fragment shader error:", gl.getShaderInfoLog(fs));
      return null;
    }

    const program = gl.createProgram();
    if (!program) return null;

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("Program link error:", gl.getProgramInfoLog(program));
      return null;
    }

    gl.useProgram(program);

    // Fullscreen quad geometry
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    // Cache uniform locations
    uniformsRef.current = {
      u_resolution: gl.getUniformLocation(program, "u_resolution"),
      u_time: gl.getUniformLocation(program, "u_time"),
      u_pointer: gl.getUniformLocation(program, "u_pointer"),
      u_pointer_active: gl.getUniformLocation(program, "u_pointer_active"),
      u_pointer_vel: gl.getUniformLocation(program, "u_pointer_vel"),
      u_dpr: gl.getUniformLocation(program, "u_dpr"),
      u_mode: gl.getUniformLocation(program, "u_mode"),
    };

    glRef.current = gl;
    programRef.current = program;
    return gl;
  }, []);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const isMobile = rect.width < ditherConfig.mobileBreakpoint;
    const scale = isMobile
      ? ditherConfig.mobileResolutionScale
      : ditherConfig.resolutionScale;
    const dpr = Math.min(window.devicePixelRatio || 1, ditherConfig.maxDpr) * scale;

    const width = Math.max(1, Math.floor(rect.width * dpr));
    const height = Math.max(1, Math.floor(rect.height * dpr));

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      glRef.current?.viewport(0, 0, width, height);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Check reduced motion preference
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = motionQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    motionQuery.addEventListener("change", onMotionChange);

    const gl = initGL(canvas);
    if (!gl) return;

    startTimeRef.current = performance.now();
    resize();

    // Initial center target
    const rect = canvas.getBoundingClientRect();
    pointerTarget.current = {
      x: rect.width * 0.5,
      y: rect.height * 0.5,
      active: 0,
    };
    pointerCurrent.current = {
      x: rect.width * 0.5,
      y: rect.height * 0.5,
      active: 0,
      vx: 0,
      vy: 0,
    };

    // Pointer tracking with physical velocity calculation
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotionRef.current || !interactive) return;
      const cRect = container.getBoundingClientRect();
      const x = e.clientX - cRect.left;
      const y = e.clientY - cRect.top;
      
      const now = performance.now();
      const dt = Math.max(1, now - lastEventPos.current.t);
      const dx = x - lastEventPos.current.x;
      const dy = y - lastEventPos.current.y;
      
      const instantVx = (dx / dt) * 16.6;
      const instantVy = (dy / dt) * 16.6;
      
      pointerTarget.current.x = x;
      pointerTarget.current.y = y;
      pointerTarget.current.active = 1.0;
      
      // Update velocity accumulator
      pointerCurrent.current.vx = pointerCurrent.current.vx * 0.6 + instantVx * 0.4;
      pointerCurrent.current.vy = pointerCurrent.current.vy * 0.6 + instantVy * 0.4;
      
      lastEventPos.current = { x, y, t: now };
    };

    const onPointerLeave = () => {
      pointerTarget.current.active = 0.0;
    };

    if (interactive && ditherConfig.pointerEnabled) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    // Visibility management (suspend RAF when tab is hidden)
    const onVisibility = () => {
      isVisibleRef.current = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    // Pause when offscreen via IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting && !document.hidden;
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // WebGL Context loss handler
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafRef.current);
    };
    const handleContextRestored = () => {
      initGL(canvas);
      resize();
    };
    canvas.addEventListener("webglcontextlost", handleContextLost, false);
    canvas.addEventListener("webglcontextrestored", handleContextRestored, false);

    // ─── Render Loop with Spring Physics ───
    const modeInt = DITHER_MODE_MAP[mode] ?? 0;
    const { stiffness, damping, velocityDecay, maxVelocity } = ditherConfig.physics;

    const render = () => {
      if (isVisibleRef.current && glRef.current && canvas) {
        const u = uniformsRef.current;
        const now = performance.now();
        const elapsed = reducedMotionRef.current
          ? 14.8 // static elegant snapshot time
          : (now - startTimeRef.current) * 0.001;

        // Spring-damper integration for pointer
        if (!reducedMotionRef.current && interactive) {
          const dx = pointerTarget.current.x - pointerCurrent.current.x;
          const dy = pointerTarget.current.y - pointerCurrent.current.y;
          
          pointerCurrent.current.vx = (pointerCurrent.current.vx + dx * stiffness) * damping;
          pointerCurrent.current.vy = (pointerCurrent.current.vy + dy * stiffness) * damping;
          
          pointerCurrent.current.x += pointerCurrent.current.vx;
          pointerCurrent.current.y += pointerCurrent.current.vy;

          // Smooth pointer active transition
          const targetActive = pointerTarget.current.active;
          pointerCurrent.current.active += (targetActive - pointerCurrent.current.active) * 0.08;
        }

        const vMag = Math.min(
          Math.sqrt(
            pointerCurrent.current.vx * pointerCurrent.current.vx +
            pointerCurrent.current.vy * pointerCurrent.current.vy
          ),
          maxVelocity
        );

        const rect = canvas.getBoundingClientRect();
        const isMobile = rect.width < ditherConfig.mobileBreakpoint;
        const scale = isMobile
          ? ditherConfig.mobileResolutionScale
          : ditherConfig.resolutionScale;
        const dpr = Math.min(window.devicePixelRatio || 1, ditherConfig.maxDpr) * scale;

        gl.uniform2f(u.u_resolution, canvas.width, canvas.height);
        gl.uniform1f(u.u_time, elapsed);
        gl.uniform2f(
          u.u_pointer,
          pointerCurrent.current.x * dpr,
          pointerCurrent.current.y * dpr
        );
        gl.uniform1f(u.u_pointer_active, pointerCurrent.current.active);
        gl.uniform1f(u.u_pointer_vel, vMag);
        gl.uniform1f(u.u_dpr, dpr);
        gl.uniform1i(u.u_mode, modeInt);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

        // In reduced motion, we only need to render one single crisp frame
        if (reducedMotionRef.current) {
          return;
        }
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (interactive && ditherConfig.pointerEnabled) {
        window.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
      }
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
      observer.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
    };
  }, [initGL, resize, mode, interactive]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      style={style}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block pointer-events-none"
        aria-hidden="true"
        role="presentation"
      />
      {/* Graceful fallback for non-WebGL / SSR */}
      <noscript>
        <div className="absolute inset-0 bg-[var(--surface)] opacity-50" />
      </noscript>
    </div>
  );
}
