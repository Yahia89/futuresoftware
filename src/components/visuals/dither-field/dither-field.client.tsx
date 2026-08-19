"use client";

import { useEffect, useRef, useCallback } from "react";
import { vertexShader, fragmentShader } from "./shaders";
import { ditherConfig } from "./config";

export function DitherField({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);
  const uniformsRef = useRef<Record<string, WebGLUniformLocation | null>>({});
  const pointerRef = useRef({ x: 0, y: 0, active: 0 });
  const startTimeRef = useRef(0);
  const isVisibleRef = useRef(true);
  const reducedMotionRef = useRef(false);

  const initGL = useCallback((canvas: HTMLCanvasElement) => {
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
    });
    if (!gl) return null;

    // Compile shaders
    const vs = gl.createShader(gl.VERTEX_SHADER);
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    if (!vs || !fs) return null;

    gl.shaderSource(vs, vertexShader);
    gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
      console.warn("Vertex shader error:", gl.getShaderInfoLog(vs));
      return null;
    }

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

    // Fullscreen quad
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

    // Store uniform locations
    uniformsRef.current = {
      u_resolution: gl.getUniformLocation(program, "u_resolution"),
      u_time: gl.getUniformLocation(program, "u_time"),
      u_pointer: gl.getUniformLocation(program, "u_pointer"),
      u_pointer_active: gl.getUniformLocation(program, "u_pointer_active"),
      u_dpr: gl.getUniformLocation(program, "u_dpr"),
    };

    glRef.current = gl;
    programRef.current = program;
    return gl;
  }, []);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const isMobile = rect.width < ditherConfig.mobileBreakpoint;
    const scale = isMobile
      ? ditherConfig.mobileResolutionScale
      : ditherConfig.resolutionScale;
    const dpr = Math.min(window.devicePixelRatio, ditherConfig.maxDpr) * scale;

    const width = Math.floor(rect.width * dpr);
    const height = Math.floor(rect.height * dpr);

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      glRef.current?.viewport(0, 0, width, height);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Check reduced motion preference
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = motionQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    motionQuery.addEventListener("change", onMotionChange);

    const gl = initGL(canvas);
    if (!gl) return; // WebGL unavailable — graceful fallback

    startTimeRef.current = performance.now();
    resize();

    // Pointer tracking (imperative — no React state)
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotionRef.current) return;
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = e.clientX - rect.left;
      pointerRef.current.y = e.clientY - rect.top;
      pointerRef.current.active = 1;
    };

    const onPointerLeave = () => {
      pointerRef.current.active = 0;
    };

    if (ditherConfig.pointerEnabled) {
      canvas.addEventListener("pointermove", onPointerMove);
      canvas.addEventListener("pointerleave", onPointerLeave);
    }

    // Visibility
    const onVisibility = () => {
      isVisibleRef.current = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    // IntersectionObserver — pause when offscreen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting && !document.hidden;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    // Resize
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    // Render loop
    const render = () => {
      if (isVisibleRef.current && glRef.current) {
        const u = uniformsRef.current;
        const elapsed = reducedMotionRef.current
          ? 5 // static time for reduced motion — shows a beautiful frozen state
          : (performance.now() - startTimeRef.current) / 1000;

        const dpr =
          Math.min(window.devicePixelRatio, ditherConfig.maxDpr) *
          (canvas.width < ditherConfig.mobileBreakpoint * ditherConfig.mobileResolutionScale
            ? ditherConfig.mobileResolutionScale
            : ditherConfig.resolutionScale);

        gl.uniform2f(u.u_resolution, canvas.width, canvas.height);
        gl.uniform1f(u.u_time, elapsed);
        gl.uniform2f(
          u.u_pointer,
          pointerRef.current.x * dpr,
          pointerRef.current.y * dpr
        );
        gl.uniform1f(u.u_pointer_active, pointerRef.current.active);
        gl.uniform1f(u.u_dpr, dpr);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafRef.current);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [initGL, resize]);

  return (
    <div className={`relative ${className}`} style={style}>
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        aria-hidden="true"
        role="presentation"
      />
      {/* Static fallback for no-WebGL */}
      <noscript>
        <div className="absolute inset-0 bg-[var(--surface)]" />
      </noscript>
    </div>
  );
}
