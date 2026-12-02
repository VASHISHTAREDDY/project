import React from "react";
import type { SchematicDrawing } from "@/data/projects";

interface ArchitecturalSchematicProps {
  schematic: SchematicDrawing;
}

export function ArchitecturalSchematic({ schematic }: ArchitecturalSchematicProps) {
  return (
    <div className="bg-[#E7E2D8] border border-[var(--hairline)] p-6 space-y-5">
      <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-3">
        <span className="font-ledger text-[#7A6A53]">{schematic.drawingCode}</span>
        <span className="font-ledger text-[#625D55]">{schematic.scale}</span>
      </div>

      {/* Bespoke 1px Blueprint Section & Massing Drawing */}
      <div className="relative w-full aspect-[4/3] border border-[var(--hairline)] bg-[#F3F0EA]/65 p-4 flex items-center justify-center">
        <svg
          viewBox="0 0 360 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-[#161514]"
          aria-label={`Architectural schematic drawing: ${schematic.title}`}
        >
          {/* Drafting Grid Hairlines */}
          <line x1="20" y1="196" x2="340" y2="196" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="20" y1="140" x2="340" y2="140" stroke="currentColor" strokeOpacity="0.16" strokeDasharray="3 3" strokeWidth="0.75" />
          <line x1="20" y1="84" x2="340" y2="84" stroke="currentColor" strokeOpacity="0.16" strokeDasharray="3 3" strokeWidth="0.75" />
          <line x1="180" y1="24" x2="180" y2="218" stroke="#6B5E4C" strokeOpacity="0.45" strokeDasharray="4 4" strokeWidth="0.8" />

          {/* Variant Geometry */}
          {schematic.variant === "cantilever" && (
            <>
              <rect x="42" y="140" width="110" height="56" stroke="currentColor" strokeWidth="1.2" fill="#EAE6DF" fillOpacity="0.55" />
              <rect x="112" y="84" width="192" height="56" stroke="currentColor" strokeWidth="1.2" fill="#F4F2EE" fillOpacity="0.8" />
              <line x1="210" y1="196" x2="328" y2="196" stroke="#6B5E4C" strokeWidth="2" />
              <line x1="152" y1="140" x2="210" y2="140" stroke="currentColor" strokeWidth="1" />
              <rect x="230" y="182" width="44" height="14" stroke="currentColor" strokeWidth="0.9" />
            </>
          )}

          {schematic.variant === "courtyard" && (
            <>
              <rect x="38" y="84" width="84" height="112" stroke="currentColor" strokeWidth="1.2" fill="#EAE6DF" fillOpacity="0.5" />
              <rect x="238" y="84" width="84" height="112" stroke="currentColor" strokeWidth="1.2" fill="#EAE6DF" fillOpacity="0.5" />
              <line x1="122" y1="110" x2="238" y2="110" stroke="currentColor" strokeWidth="1" />
              <line x1="122" y1="196" x2="238" y2="196" stroke="#6B5E4C" strokeWidth="2" />
              <line x1="150" y1="84" x2="150" y2="196" stroke="currentColor" strokeOpacity="0.3" strokeWidth="0.75" />
              <line x1="210" y1="84" x2="210" y2="196" stroke="currentColor" strokeOpacity="0.3" strokeWidth="0.75" />
            </>
          )}

          {schematic.variant === "atrium" && (
            <>
              <rect x="48" y="64" width="264" height="132" stroke="currentColor" strokeWidth="1.2" />
              <rect x="150" y="102" width="60" height="94" stroke="currentColor" strokeWidth="1.1" fill="#EAE6DF" fillOpacity="0.65" />
              <line x1="48" y1="126" x2="150" y2="126" stroke="currentColor" strokeWidth="1" />
              <line x1="252" y1="64" x2="252" y2="196" stroke="currentColor" strokeWidth="0.8" />
              <line x1="264" y1="64" x2="264" y2="196" stroke="currentColor" strokeWidth="0.8" />
              <line x1="276" y1="64" x2="276" y2="196" stroke="currentColor" strokeWidth="0.8" />
              <line x1="288" y1="64" x2="288" y2="196" stroke="currentColor" strokeWidth="0.8" />
            </>
          )}

          {schematic.variant === "vault" && (
            <>
              <rect x="64" y="68" width="232" height="128" stroke="currentColor" strokeWidth="1.2" />
              <path d="M126 196 V128 C126 98 234 98 234 128 V196" stroke="currentColor" strokeWidth="1.2" fill="#EAE6DF" fillOpacity="0.5" />
              <path d="M138 196 V130 C138 108 222 108 222 130 V196" stroke="#6B5E4C" strokeWidth="1.1" />
              <rect x="158" y="178" width="44" height="18" stroke="currentColor" strokeWidth="1" fill="#F4F2EE" />
              <line x1="120" y1="68" x2="240" y2="68" stroke="#F4F2EE" strokeWidth="3" />
              <line x1="120" y1="58" x2="240" y2="58" stroke="currentColor" strokeWidth="0.9" />
            </>
          )}

          {schematic.variant === "terraced" && (
            <>
              <path d="M24 196 L140 162 L236 132 L336 106" stroke="currentColor" strokeOpacity="0.35" strokeDasharray="3 3" strokeWidth="1" />
              <rect x="44" y="136" width="124" height="60" stroke="currentColor" strokeWidth="1.2" fill="#EAE6DF" fillOpacity="0.55" />
              <rect x="148" y="96" width="144" height="40" stroke="currentColor" strokeWidth="1.2" fill="#F4F2EE" fillOpacity="0.7" />
              <line x1="34" y1="136" x2="180" y2="136" stroke="#6B5E4C" strokeWidth="1.8" />
              <line x1="136" y1="96" x2="306" y2="96" stroke="#6B5E4C" strokeWidth="1.8" />
            </>
          )}

          {schematic.variant === "axis" && (
            <>
              <rect x="52" y="72" width="256" height="124" stroke="currentColor" strokeWidth="1.2" />
              <rect x="92" y="114" width="60" height="82" stroke="currentColor" strokeWidth="1" fill="#EAE6DF" fillOpacity="0.45" />
              <rect x="208" y="114" width="60" height="82" stroke="currentColor" strokeWidth="1" fill="#EAE6DF" fillOpacity="0.45" />
              <line x1="180" y1="72" x2="180" y2="156" stroke="#6B5E4C" strokeWidth="1.1" />
              <rect x="148" y="172" width="64" height="24" stroke="currentColor" strokeWidth="1.1" fill="#F4F2EE" />
            </>
          )}

          {/* Elevation Datum Ticks */}
          <circle cx="32" cy="84" r="2.5" stroke="#6B5E4C" strokeWidth="1" />
          <circle cx="32" cy="140" r="2.5" stroke="#6B5E4C" strokeWidth="1" />
          <circle cx="32" cy="196" r="2.5" stroke="currentColor" strokeWidth="1" />

          {/* North Compass Marker */}
          <g transform="translate(320, 38)">
            <circle cx="0" cy="0" r="10" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.8" />
            <line x1="0" y1="8" x2="0" y2="-8" stroke="currentColor" strokeWidth="1" />
            <path d="M-3 -3 L0 -8 L3 -3" stroke="currentColor" strokeWidth="1" />
          </g>
        </svg>
      </div>

      <div className="space-y-2.5">
        <h3 className="font-editorial text-2xl text-[#161514]">{schematic.title}</h3>
        <div className="space-y-1 pt-1 border-t border-[var(--hairline)]">
          {schematic.datums.map((datum) => (
            <span key={datum} className="font-ledger text-[10px] text-[#625D55] block">
              {datum}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
