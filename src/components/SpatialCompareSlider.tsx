"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import type { ProjectMonograph } from "@/data/projects";

interface SpatialCompareSliderProps {
  project: ProjectMonograph;
  title?: string;
  subtitle?: string;
}

export function SpatialCompareSlider({
  project,
  title = "Elevation Study to Built Reality",
  subtitle = "Scrub between structural drafting geometry and the finished stone-and-plaster execution.",
}: SpatialCompareSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(46);
  const [isDragging, setIsDragging] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / Math.max(rect.width, 1)) * 100;
    setPosition(Math.max(4, Math.min(96, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((prev) => Math.max(4, prev - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((prev) => Math.min(96, prev + 4));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(96);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="font-meta text-[#7A6A53] block">
            {project.schematic.drawingCode}
          </span>
          <h3 className="font-editorial text-3xl sm:text-4xl text-[#161514]">{title}</h3>
        </div>
        <p className="font-prose text-sm sm:text-base text-[#625D55] max-w-md">{subtitle}</p>
      </div>

      {/* Interactive Scrub Viewport */}
      <div
        ref={containerRef}
        role="slider"
        tabIndex={0}
        aria-label={`Blueprint to built comparison for ${project.title}`}
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(position)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onKeyDown={handleKeyDown}
        data-cursor="SCRUB"
        className="relative w-full aspect-[16/9] max-h-[680px] overflow-hidden border border-[var(--hairline)] bg-[#E7E2D8] select-none touch-none cursor-ew-resize outline-none focus-visible:border-[#161514]"
      >
        {/* Base Layer: Built Reality Photograph */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <span className="absolute bottom-4 right-4 px-3 py-1.5 bg-[#141312]/80 text-[#F3F0EA] font-ledger text-[10px]">
            EXECUTED SPACE · {project.year}
          </span>
        </div>

        {/* Overlay Layer (Clipped): Architectural Wireframe / CAD Line Elevation */}
        <div
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          className="absolute inset-0 bg-[#E7E2D8] pointer-events-none"
        >
          {/* Faint Ghost Trace Underlay for Optical Alignment */}
          <Image
            src={project.coverImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-[0.12] grayscale contrast-150"
          />

          {/* High-Precision CAD Structural Elevation Drafting Lines */}
          <svg
            viewBox="0 0 1200 675"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 w-full h-full text-[#161514]"
            aria-hidden="true"
          >
            {/* Drafting Perimeter & Structural Column Gridlines */}
            <g stroke="currentColor" strokeOpacity="0.18" strokeWidth="1">
              <line x1="160" y1="0" x2="160" y2="675" strokeDasharray="6 6" />
              <line x1="420" y1="0" x2="420" y2="675" strokeDasharray="6 6" />
              <line x1="680" y1="0" x2="680" y2="675" strokeDasharray="6 6" />
              <line x1="940" y1="0" x2="940" y2="675" strokeDasharray="6 6" />
              <line x1="0" y1="150" x2="1200" y2="150" strokeDasharray="4 6" />
              <line x1="0" y1="360" x2="1200" y2="360" strokeDasharray="4 6" />
              <line x1="0" y1="525" x2="1200" y2="525" />
            </g>

            {/* Primary Architectural Cantilever Massing Wireframe */}
            <g stroke="currentColor" strokeWidth="1.35" fill="none">
              <rect x="130" y="96" width="380" height="224" />
              <rect x="220" y="122" width="210" height="198" />
              <rect x="510" y="0" width="690" height="250" />
              <line x1="510" y1="250" x2="820" y2="338" />
              <line x1="820" y1="338" x2="1200" y2="338" />
              <rect x="130" y="320" width="520" height="205" />
              <rect x="650" y="250" width="550" height="275" />
              {/* Recessed Plinth & Water Steps */}
              <polygon points="480,525 780,525 1120,675 430,675" stroke="#7A6A53" strokeWidth="1.5" />
              <line x1="480" y1="548" x2="720" y2="548" stroke="#7A6A53" strokeWidth="1.2" />
              <line x1="455" y1="572" x2="738" y2="572" stroke="#7A6A53" strokeWidth="1.2" />
            </g>

            {/* Elevation Callout Tags */}
            <g fill="#161514" fontSize="12" fontFamily="monospace">
              <text x="64" y="142">DATUM +7.80 M</text>
              <text x="64" y="352">SOFFIT +4.10 M</text>
              <text x="64" y="518">PLINTH +0.00 M</text>
              <text x="168" y="42">GRID A</text>
              <text x="428" y="42">GRID B</text>
              <text x="688" y="42">GRID C</text>
              <text x="948" y="42">GRID D</text>
            </g>
          </svg>

          <span className="absolute bottom-4 left-4 px-3 py-1.5 bg-[#E7E2D8]/95 border border-[var(--hairline)] text-[#161514] font-ledger text-[10px]">
            CAD ELEVATION WIREFRAME · {project.schematic.scale}
          </span>
        </div>

        {/* Vertical Bronze Divider & Sharp Architectural Scrubber Handle */}
        <div
          style={{ left: `${position}%` }}
          className="absolute inset-y-0 w-px bg-[#7A6A53] -translate-x-1/2 pointer-events-none"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-[#141312] text-[#F3F0EA] border border-[#7A6A53] flex items-center justify-center">
            <MoveHorizontal className="w-4 h-4" strokeWidth={1.25} />
          </div>
        </div>
      </div>
    </div>
  );
}
