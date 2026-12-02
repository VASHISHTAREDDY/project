"use client";

import React, { useEffect, useRef, useState } from "react";

const VERTEX_SHADER_SOURCE = `#version 300 es
in vec2 a_position;
out vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `#version 300 es
precision mediump float;
in vec2 v_uv;
out vec4 outColor;

uniform float u_time;
uniform float u_scroll;
uniform vec2 u_pointer;
uniform vec2 u_resolution;
uniform vec3 u_baseColor;
uniform vec3 u_highlightColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 p = vec2(uv.x * aspect, uv.y);

  // Subtle architectural louver daylight slats drifting slowly
  float slant = p.x * 1.15 - p.y * 0.52 + u_scroll * 0.18 + u_pointer.x * 0.08;
  float slatWave = sin(slant * 7.5 + sin(u_time * 0.18) * 0.45) * 0.5 + 0.5;
  float softCaustic = smoothstep(0.32, 0.92, slatWave);

  // Broad warm sunbeam envelope responding softly to pointer & scroll
  vec2 sunCenter = vec2(0.68 * aspect + u_pointer.x * 0.14, 0.42 - u_pointer.y * 0.1);
  float beam = exp(-2.1 * length(p - sunCenter));

  // Fine mineral lime-plaster trowel grain
  float plasterGrain = noise(uv * vec2(140.0 * aspect, 140.0)) * 0.032;
  float broadWash = noise(p * 2.4 + vec2(u_time * 0.025, u_scroll * 0.08));

  float lightMix = clamp(softCaustic * beam * 0.55 + broadWash * 0.12 - plasterGrain, 0.0, 1.0);
  vec3 color = mix(u_baseColor, u_highlightColor, lightMix);

  outColor = vec4(color, 1.0);
}
`;

interface PlasterLightCanvasProps {
  variant?: "plaster" | "travertine";
  className?: string;
}

export function PlasterLightCanvas({
  variant = "plaster",
  className = "",
}: PlasterLightCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    });

    if (!gl) {
      const id = requestAnimationFrame(() => setFallbackMode(true));
      return () => cancelAnimationFrame(id);
    }

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
    if (!vs || !fs) {
      const id = requestAnimationFrame(() => setFallbackMode(true));
      return () => cancelAnimationFrame(id);
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      const id = requestAnimationFrame(() => setFallbackMode(true));
      return () => cancelAnimationFrame(id);
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLoc = gl.getAttribLocation(program, "a_position");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uScroll = gl.getUniformLocation(program, "u_scroll");
    const uPointer = gl.getUniformLocation(program, "u_pointer");
    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uBaseColor = gl.getUniformLocation(program, "u_baseColor");
    const uHighlightColor = gl.getUniformLocation(program, "u_highlightColor");

    const baseRgb =
      variant === "travertine" ? [0.906, 0.886, 0.847] : [0.953, 0.941, 0.918];
    const highlightRgb =
      variant === "travertine" ? [0.961, 0.945, 0.914] : [0.985, 0.974, 0.945];

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isVisible = true;
    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, width, height);
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      targetY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const renderFrame = (now: number) => {
      if (isVisible) {
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;

        gl.useProgram(program);
        gl.enableVertexAttribArray(positionLoc);
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

        const elapsed = reducedMotion ? 0 : (now - startTime) * 0.001;
        gl.uniform1f(uTime, elapsed);
        gl.uniform1f(uScroll, window.scrollY * 0.0015);
        gl.uniform2f(uPointer, currentX, currentY);
        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform3fv(uBaseColor, baseRgb);
        gl.uniform3fv(uHighlightColor, highlightRgb);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [variant]);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          variant === "travertine"
            ? "bg-gradient-to-br from-[#EFECE5] via-[#E7E2D8] to-[#DFD8CA]"
            : "bg-gradient-to-br from-[#F7F5F0] via-[#F3F0EA] to-[#ECE7DE]"
        } ${className}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}
