"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { MATERIALS } from "@/data/materials";
import { PROJECTS } from "@/data/projects";
import { ArchitecturalLink } from "@/components/PageCurtain";

const TRANSITION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MaterialPaletteInspector() {
  const [selectedId, setSelectedId] = useState<string>(MATERIALS[0].id);

  const activeMaterial =
    MATERIALS.find((mat) => mat.id === selectedId) ?? MATERIALS[0];

  const pairedProjects = PROJECTS.filter((project) =>
    activeMaterial.pairedProjectSlugs.includes(project.slug)
  );

  return (
    <section
      aria-labelledby="material-library-heading"
      className="bg-[#F3F0EA] text-[#161514] py-28 md:py-36 border-t border-[var(--hairline)]"
    >
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        {/* Section Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-[var(--hairline)]">
          <div className="space-y-3">
            <span className="font-meta text-[#625D55] block">
              04 / TACTILE MATERIAL ARCHIVE
            </span>
            <h2
              id="material-library-heading"
              className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#161514]"
            >
              Matter &amp; Patination
            </h2>
          </div>

          <p className="font-prose text-base text-[#625D55] max-w-md">
            Select a quarry sample below to inspect its mineral provenance, surface behavior over
            monsoon cycles, and realized commissions.
          </p>
        </div>

        {/* Swatch Selector + Live Material Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start">
          {/* Left 5 Columns: Swatch Selector List */}
          <div className="lg:col-span-5 divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
            {MATERIALS.map((mat) => {
              const active = mat.id === activeMaterial.id;
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setSelectedId(mat.id)}
                  onMouseEnter={() => setSelectedId(mat.id)}
                  data-cursor="EXPLORE"
                  aria-pressed={active}
                  className={`w-full py-5 px-3 -mx-3 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                    active ? "bg-[#E7E2D8]" : "hover:bg-[#E7E2D8]/50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: mat.swatchColor }}
                      className="w-7 h-7 border border-[#161514]/20 shrink-0"
                    />
                    <div>
                      <span className="font-ledger text-[10px] text-[#7A6A53] block">
                        {mat.code}
                      </span>
                      <span className="font-editorial text-2xl text-[#161514] block">
                        {mat.name}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`font-ledger text-[10px] transition-opacity ${
                      active ? "opacity-100 text-[#161514]" : "opacity-35"
                    }`}
                  >
                    {active ? "ACTIVE" : "SELECT"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Tactile Plate + Architectural Spec Sheet */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMaterial.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: TRANSITION_EASE }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 border border-[var(--hairline)] bg-[#E7E2D8]/60 p-6 sm:p-8"
              >
                <div className="md:col-span-5 relative aspect-square bg-[#141312] overflow-hidden border border-[var(--hairline)]">
                  <Image
                    src={activeMaterial.imageSrc}
                    alt={activeMaterial.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 24vw"
                    className="object-cover object-center"
                  />
                </div>

                <div className="md:col-span-7 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3">
                      <span className="font-ledger text-[#7A6A53]">
                        {activeMaterial.code}
                      </span>
                      <span className="font-meta text-[#625D55]">SPECIFICATION SHEET</span>
                    </div>

                    <p className="font-prose text-base text-[#161514]">
                      {activeMaterial.poeticNote}
                    </p>

                    <div className="space-y-3 pt-2 text-xs">
                      <div>
                        <span className="font-meta text-[#625D55] block mb-0.5">
                          ORIGIN / QUARRY
                        </span>
                        <p className="text-[#161514]">{activeMaterial.originQuarry}</p>
                      </div>
                      <div>
                        <span className="font-meta text-[#625D55] block mb-0.5">
                          SURFACE FINISH &amp; AGING PATINA
                        </span>
                        <p className="text-[#161514] leading-relaxed">
                          {activeMaterial.surfaceFinishAndPatina}
                        </p>
                      </div>
                      <div>
                        <span className="font-meta text-[#625D55] block mb-0.5">
                          THERMAL &amp; ACOUSTIC PERFORMANCE
                        </span>
                        <p className="text-[#161514] leading-relaxed">
                          {activeMaterial.thermalAcoustic}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Paired Commissions Direct Links */}
                  <div className="pt-4 border-t border-[var(--hairline)] space-y-2.5">
                    <span className="font-meta text-[#625D55] block">
                      PAIRED COMMISSIONS
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {pairedProjects.map((project) => (
                        <ArchitecturalLink
                          key={project.slug}
                          href={`/projects/${project.slug}`}
                          curtainLabel={project.title}
                          data-cursor="VIEW MONOGRAPH"
                          className="group inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--hairline-strong)] bg-[#F3F0EA] text-[#161514] hover:bg-[#141312] hover:text-[#F3F0EA] transition-colors"
                        >
                          <span className="font-ledger text-[10px] text-[#7A6A53] group-hover:text-[#E7E2D8]">
                            {project.index}
                          </span>
                          <span className="font-meta text-[10px]">{project.title}</span>
                          <ArrowUpRight className="w-3 h-3" strokeWidth={1.25} />
                        </ArchitecturalLink>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
