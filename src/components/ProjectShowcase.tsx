"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCategory, type ProjectMonograph } from "@/data/projects";
import { ArchitecturalLink } from "@/components/PageCurtain";
import { usePortfolioView, type PortfolioViewMode } from "@/components/PortfolioViewContext";

type FilterValue = "ALL" | ProjectCategory;

const FILTER_OPTIONS: { label: string; value: FilterValue }[] = [
  { label: "ALL", value: "ALL" },
  { label: "PRIVATE RESIDENCES", value: "PRIVATE RESIDENCES" },
  { label: "ESTATES & VILLAS", value: "ESTATES & VILLAS" },
  { label: "COMMERCIAL & HOSPITALITY", value: "COMMERCIAL & HOSPITALITY" },
];

const TRANSITION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ParallaxProjectCardProps {
  project: ProjectMonograph;
  columnPosition: "left" | "right";
}

function ParallaxProjectCard({ project, columnPosition }: ParallaxProjectCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const aspectClass = columnPosition === "left" ? "aspect-[16/10]" : "aspect-[4/5]";
  const offsetClass = columnPosition === "right" ? "md:mt-28" : "";

  return (
    <motion.article
      layout
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      transition={{ duration: 0.55, ease: TRANSITION_EASE }}
      className={offsetClass}
    >
      <ArchitecturalLink
        href={`/projects/${project.slug}`}
        curtainLabel={project.title}
        data-cursor="VIEW MONOGRAPH"
        className="group block"
      >
        {/* Parallax Architectural Frame */}
        <div
          ref={frameRef}
          className={`relative w-full ${aspectClass} overflow-hidden bg-[#E7E2D8]`}
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { y }}
            className="absolute inset-0 scale-[1.12] will-change-transform"
          >
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>

        {/* Exhibition Metadata & Animated Bronze Rule */}
        <div className="pt-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[#161514]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-ledger text-[#7A6A53]">{project.index}</span>
              <span className="text-[#625D55]/40">·</span>
              <h3 className="font-meta text-[#161514] group-hover:text-[#7A6A53] transition-colors">
                {project.title}
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-ledger text-[#625D55]">
                {project.city} · {project.scaleSqFt} SQ.FT
              </span>
              <ArrowUpRight
                className="w-4 h-4 text-[#625D55] group-hover:text-[#7A6A53] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.25}
              />
            </div>
          </div>

          <p className="font-prose text-base md:text-lg text-[#625D55] max-w-xl">
            {project.shortNote}
          </p>

          <div className="relative h-px w-full bg-[var(--hairline)] overflow-hidden">
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[#7A6A53] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </div>
        </div>
      </ArchitecturalLink>
    </motion.article>
  );
}

export function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("ALL");
  const { viewMode, setViewMode } = usePortfolioView();
  const [hoveredProject, setHoveredProject] = useState<ProjectMonograph | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const cursorX = useMotionValue(-400);
  const cursorY = useMotionValue(-400);

  const springX = useSpring(cursorX, { stiffness: 260, damping: 28, mass: 0.45 });
  const springY = useSpring(cursorY, { stiffness: 260, damping: 28, mass: 0.45 });

  const filteredProjects = useMemo(() => {
    if (activeFilter === "ALL") return PROJECTS;
    return PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const countForFilter = (filter: FilterValue) => {
    const count =
      filter === "ALL"
        ? PROJECTS.length
        : PROJECTS.filter((p) => p.category === filter).length;
    return String(count).padStart(2, "0");
  };

  const handleTablePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    cursorX.set(e.clientX + 28);
    cursorY.set(e.clientY - 110);
  };

  return (
    <section
      id="works"
      aria-labelledby="selected-works-heading"
      className="bg-[#F3F0EA] text-[#161514] py-28 md:py-40 border-t border-[var(--hairline)]"
    >
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          <div className="space-y-3">
            <span className="font-meta text-[#625D55] block">
              02 / SELECTED EXHIBITION
            </span>
            <h2
              id="selected-works-heading"
              className="font-editorial text-4xl sm:text-5xl md:text-6xl text-[#161514]"
            >
              Monographs in Stone &amp; Light
            </h2>
          </div>

          <p className="font-prose text-base text-[#625D55] max-w-md">
            Six curated residential, villa, and hospitality works—experienced either as a spatial
            exhibition or a technical architectural index.
          </p>
        </div>

        {/* Typology Filter Pills & Dual-Mode Switcher */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 py-5 border-t border-b border-[var(--hairline)] mb-16 md:mb-24">
          <div
            role="tablist"
            aria-label="Filter commissions by typology"
            className="flex flex-wrap items-center gap-6 sm:gap-8"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(option.value)}
                  className={`relative pb-1.5 flex items-baseline gap-1.5 cursor-pointer transition-colors ${
                    active ? "text-[#161514]" : "text-[#625D55] hover:text-[#161514]"
                  }`}
                >
                  <span className="font-meta">{option.label}</span>
                  <span className="font-ledger text-[10px] text-[#7A6A53]">
                    {countForFilter(option.value)}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="activeFilterRule"
                      transition={{ duration: 0.35, ease: TRANSITION_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-px bg-[#161514]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-4 self-start xl:self-auto">
            <span className="hidden sm:inline font-ledger text-[10px] text-[#625D55]">
              KEYS [1 / 2]
            </span>
            <div
              role="group"
              aria-label="Portfolio view mode"
              className="inline-flex border border-[var(--hairline)] bg-[#F3F0EA]"
            >
              {(
                [
                  { id: "EDITORIAL", label: "EXHIBITION" },
                  { id: "INDEX", label: "INDEX LEDGER" },
                ] as { id: PortfolioViewMode; label: string }[]
              ).map((mode) => {
                const active = viewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      setViewMode(mode.id);
                      setHoveredProject(null);
                    }}
                    aria-pressed={active}
                    className={`relative px-5 py-2.5 font-meta cursor-pointer transition-colors ${
                      active ? "text-[#F3F0EA]" : "text-[#625D55] hover:text-[#161514]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="viewModePill"
                        transition={{ duration: 0.35, ease: TRANSITION_EASE }}
                        className="absolute inset-0 bg-[#161514]"
                      />
                    )}
                    <span className="relative z-10">{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mode 1 vs Mode 2 */}
        <AnimatePresence mode="wait">
          {viewMode === "EDITORIAL" ? (
            <motion.div
              key="editorial-gallery"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: TRANSITION_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-24 md:gap-y-36 items-start"
            >
              {filteredProjects.map((project, idx) => (
                <ParallaxProjectCard
                  key={project.slug}
                  project={project}
                  columnPosition={idx % 2 === 0 ? "left" : "right"}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="index-ledger"
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: TRANSITION_EASE }}
              onPointerMove={handleTablePointerMove}
              onPointerLeave={() => setHoveredProject(null)}
              className="relative"
            >
              {/* Ledger Header Row */}
              <div className="grid grid-cols-12 gap-4 py-4 border-b border-[var(--hairline)] text-[#625D55]">
                <div className="col-span-2 md:col-span-1 font-meta">NO.</div>
                <div className="col-span-6 md:col-span-4 font-meta">PROJECT</div>
                <div className="hidden md:block md:col-span-2 font-meta">TYPOLOGY</div>
                <div className="col-span-4 md:col-span-2 font-meta">LOCATION</div>
                <div className="hidden md:block md:col-span-2 font-meta text-right">AREA</div>
                <div className="hidden sm:block md:col-span-1 font-meta text-right">YEAR</div>
              </div>

              {/* Ledger Rows */}
              <div className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]">
                {filteredProjects.map((project) => (
                  <ArchitecturalLink
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    curtainLabel={project.title}
                    data-cursor="VIEW MONOGRAPH"
                    onMouseEnter={(e) => {
                      cursorX.set(e.clientX + 28);
                      cursorY.set(e.clientY - 110);
                      setHoveredProject(project);
                    }}
                    onFocus={() => setHoveredProject(project)}
                    className="group grid grid-cols-12 gap-4 py-6 items-center hover:bg-[#E7E2D8] transition-colors duration-300 px-2 -mx-2"
                  >
                    <div className="col-span-2 md:col-span-1 font-ledger text-[#7A6A53]">
                      {project.index}
                    </div>
                    <div className="col-span-6 md:col-span-4 flex items-center gap-3">
                      <span className="font-editorial text-2xl md:text-3xl text-[#161514] group-hover:text-[#7A6A53] transition-colors">
                        {project.title}
                      </span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#7A6A53] transition-opacity"
                        strokeWidth={1.25}
                      />
                    </div>
                    <div className="hidden md:block md:col-span-2 text-xs text-[#625D55]">
                      {project.typology}
                    </div>
                    <div className="col-span-4 md:col-span-2 font-meta text-[#625D55] truncate">
                      {project.city}
                    </div>
                    <div className="hidden md:block md:col-span-2 font-ledger text-[#161514] text-right">
                      {project.scaleSqFt} SQ.FT
                    </div>
                    <div className="hidden sm:block md:col-span-1 font-ledger text-[#625D55] text-right">
                      {project.year}
                    </div>
                  </ArchitecturalLink>
                ))}
              </div>

              {/* Desktop Spring-Tracked Floating Preview Frame */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    key={hoveredProject.slug}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.22, ease: TRANSITION_EASE }}
                    style={{
                      x: springX,
                      y: springY,
                    }}
                    aria-hidden="true"
                    className="hidden lg:block fixed top-0 left-0 z-30 w-[268px] aspect-[4/3] pointer-events-none bg-[#E7E2D8] border border-[var(--hairline-strong)] overflow-hidden"
                  >
                    <Image
                      src={hoveredProject.coverImage}
                      alt=""
                      fill
                      sizes="268px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 px-3 py-2 bg-[#141312]/85 text-[#F3F0EA] flex items-center justify-between">
                      <span className="font-ledger text-[10px]">{hoveredProject.index}</span>
                      <span className="font-meta text-[9px] tracking-[0.16em]">
                        {hoveredProject.city} · {hoveredProject.budgetTier}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
