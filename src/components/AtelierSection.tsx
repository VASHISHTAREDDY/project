"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { STUDIO_CONFIG } from "@/config/studio";
import { useCommission } from "@/components/CommissionDrawer";
import { PlasterLightCanvas } from "@/components/PlasterLightCanvas";

interface AtelierPhase {
  index: string;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
}

const ATELIER_PHASES: AtelierPhase[] = [
  {
    index: "01",
    title: "Site & Climate Feasibility",
    duration: "Weeks 01 – 06",
    summary:
      "Every commission opens on site with solar-path analysis, wind corridors, soil strata testing, and topographic datum surveys. Massing studies establish quiet privacy thresholds before a single interior partition is drawn.",
    deliverables: [
      "Topographic & Solar Azimuth Mapping",
      "Programmatic Volume & Massing Models",
      "Preliminary Cost & Structural Envelope Brief",
    ],
  },
  {
    index: "02",
    title: "Spatial Massing & 3D Visualization",
    duration: "Weeks 07 – 16",
    summary:
      "We articulate spatial sequences through hand-drafted section cuts, daylight simulation, and tactile stone-and-timber boards. Clients walk every courtyard and threshold through physically calibrated lighting studies.",
    deliverables: [
      "Architectural Plans, Sections & Elevation Folios",
      "Daylight & Shadow Choreography Visualizations",
      "Physical Quarry & Timber Swatch Archive",
    ],
  },
  {
    index: "03",
    title: "Structural Detailing & Material Curation",
    duration: "Months 04 – 07",
    summary:
      "Quiet luxury resides in invisible engineering: flush brass floor channels, zero-trim shadow reveals, hand-dressed stone coursing diagrams, and custom architectural joinery fabricated alongside master craftspeople.",
    deliverables: [
      "Full Structural & MEP Integration Drawings",
      "1:1 Stone Coursing & Millwork Joinery Schedules",
      "Custom Hardware, Lighting & Furniture Specifications",
    ],
  },
  {
    index: "04",
    title: "Turnkey Execution & Styling",
    duration: "Months 08 – Completion",
    summary:
      "Principals personally oversee quarry block selection, on-site lime plaster slaking, and site supervision through final hand-over—culminating in quiet textile, art plinth, and botanical curation.",
    deliverables: [
      "Quarry Block Tagging & Site Supervision",
      "Acoustic & Architectural Lighting Calibration",
      "Final Spatial Styling & Archival Monograph",
    ],
  },
];

const ACCORDION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AtelierSection() {
  const [openPhase, setOpenPhase] = useState<string>("01");
  const shouldReduceMotion = useReducedMotion();
  const { openCommission } = useCommission();

  const togglePhase = (index: string) => {
    setOpenPhase((prev) => (prev === index ? "" : index));
  };

  return (
    <section
      id="atelier"
      aria-labelledby="atelier-heading"
      className="relative overflow-hidden bg-[#E7E2D8] text-[#161514] border-t border-[var(--hairline)] py-28 md:py-40"
    >
      <PlasterLightCanvas variant="travertine" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 space-y-20">
        {/* Studio Practice Metrics Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)]">
          {STUDIO_CONFIG.metrics.map((metric) => (
            <div key={metric.label} className="py-7 sm:px-8 first:sm:pl-0 last:sm:pr-0 space-y-2">
              <span className="font-editorial text-3xl sm:text-4xl text-[#161514] block">
                {metric.value}
              </span>
              <span className="font-meta text-[#625D55] block">{metric.label}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-start">
          {/* Left 4 Columns */}
          <div className="lg:col-span-4 space-y-6">
            <span className="font-meta text-[#625D55] block">05 / ATELIER METHODOLOGY</span>
            <h2
              id="atelier-heading"
              className="font-editorial text-4xl sm:text-5xl text-[#161514]"
            >
              Unhurried Craft
            </h2>
            <p className="font-prose text-base text-[#625D55] max-w-sm">
              Our studio guides private residences, estates, and boutique hospitality sanctuaries
              from raw site contour to final stone placement.
            </p>

            <div className="pt-4 border-t border-[var(--hairline)] max-w-xs space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-meta text-[#625D55]">COMMISSION THRESHOLD</span>
                <span className="font-ledger text-[#161514]">
                  {STUDIO_CONFIG.minimumCommission}
                </span>
              </div>
              <button
                type="button"
                onClick={() => openCommission()}
                className="font-meta text-[#161514] border-b border-[#161514]/40 pb-1 hover:text-[#7A6A53] hover:border-[#7A6A53] transition-colors cursor-pointer"
              >
                REQUEST CONSULTATION →
              </button>
            </div>
          </div>

          {/* Right 8 Columns: 4-Phase Hairline Accordion */}
          <div className="lg:col-span-8 border-t border-[var(--hairline)] divide-y divide-[var(--hairline)] border-b">
            {ATELIER_PHASES.map((phase) => {
              const isOpen = openPhase === phase.index;
              return (
                <div key={phase.index} className="py-6 sm:py-7">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => togglePhase(phase.index)}
                    className="w-full flex items-start sm:items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span
                        className={`font-ledger transition-colors ${
                          isOpen ? "text-[#7A6A53]" : "text-[#625D55]"
                        }`}
                      >
                        {phase.index}
                      </span>
                      <h3 className="font-editorial text-2xl sm:text-3xl text-[#161514] group-hover:text-[#7A6A53] transition-colors">
                        {phase.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-5 shrink-0 pt-1 sm:pt-0">
                      <span className="hidden sm:inline font-ledger text-[#625D55]">
                        {phase.duration}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.35, ease: ACCORDION_EASE }}
                        className="text-[#161514] group-hover:text-[#7A6A53] transition-colors"
                      >
                        <Plus className="w-4 h-4" strokeWidth={1.25} />
                      </motion.span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: ACCORDION_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 pl-9 sm:pl-14 pr-2 grid grid-cols-1 md:grid-cols-12 gap-6">
                          <p className="md:col-span-7 font-prose text-sm sm:text-base text-[#625D55]">
                            {phase.summary}
                          </p>
                          <div className="md:col-span-5 md:border-l md:border-[var(--hairline)] md:pl-6 space-y-2">
                            <span className="font-meta text-[#7A6A53] block">
                              KEY DELIVERABLES
                            </span>
                            <ul className="space-y-1.5">
                              {phase.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="text-xs text-[#161514]/85 flex items-start gap-2"
                                >
                                  <span className="text-[#7A6A53] mt-0.5">—</span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
