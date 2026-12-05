"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ArchitecturalWork, type WorkCategory } from "@/data/projects";
import { useSpatialMorph } from "@/components/SpatialMorph";
import { IrisRevealImage } from "@/components/IrisRevealImage";
import { SplitTextReveal } from "@/components/SplitTextReveal";

type FilterOption = "ALL" | WorkCategory;
type ViewMode = "GALLERY" | "INDEX";

const FILTERS: FilterOption[] = ["ALL", "RESIDENCES", "VILLAS", "HOSPITALITY"];
const LIQUID_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];
const FILTER_SPRING = { type: "spring" as const, stiffness: 160, damping: 26 };

interface GalleryCardProps {
  work: ArchitecturalWork;
  columnPosition: "left" | "right";
}

function VelocityGalleryCard({ work, columnPosition }: GalleryCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { morphToProject } = useSpatialMorph();

  const aspectClass = columnPosition === "left" ? "aspect-[16/10]" : "aspect-[3/4]";
  const staggerOffset = columnPosition === "right" ? "md:mt-24" : "";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    morphToProject(work, frameRef.current);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={FILTER_SPRING}
      className={staggerOffset}
    >
      <Link
        href={`/projects/${work.slug}`}
        prefetch
        onClick={handleClick}
        data-cursor="VIEW"
        className="group block"
      >
        <div
          ref={frameRef}
          data-project-frame={work.slug}
          className={`relative w-full ${aspectClass} overflow-hidden bg-[#EAE5DC]`}
        >
          <motion.div
            layoutId={`project-image-${work.slug}`}
            transition={{ duration: 0.95, ease: LIQUID_EASE }}
            className="w-full h-full"
          >
            <IrisRevealImage
              src={work.heroImage}
              alt={work.heroAlt}
              sizes="(max-width: 768px) 100vw, 45vw"
              imgClassName="transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
            />
          </motion.div>
        </div>

        <div className="pt-5 flex items-baseline justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-cinema text-3xl sm:text-4xl text-[#181715] group-hover:text-[#8A7254] transition-colors">
              {work.title}
            </h3>
            <p className="font-whisper text-[#666159]">
              {work.location} · {work.year}
            </p>
          </div>

          <ArrowUpRight
            className="w-4 h-4 text-[#666159] group-hover:text-[#8A7254] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
            strokeWidth={1.1}
          />
        </div>
      </Link>
    </motion.article>
  );
}

export function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");
  const [viewMode, setViewMode] = useState<ViewMode>("GALLERY");
  const [hoveredWork, setHoveredWork] = useState<ArchitecturalWork | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const { morphToProject } = useSpatialMorph();
  const hoverFrameRef = useRef<HTMLDivElement>(null);

  // Scroll velocity skew & optical stretch for Gallery frames
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const rawSkew = useTransform(scrollVelocity, [-2400, 0, 2400], [-1.2, 0, 1.2]);
  const rawScaleY = useTransform(scrollVelocity, [-2400, 0, 2400], [1.02, 1, 1.02]);

  const smoothSkew = useSpring(rawSkew, { stiffness: 120, damping: 28, mass: 0.6 });
  const smoothScaleY = useSpring(rawScaleY, { stiffness: 120, damping: 28, mass: 0.6 });

  // Dual-axis spring physics for Index mode hover preview
  const previewX = useMotionValue(-500);
  const previewY = useMotionValue(-500);
  const springPreviewX = useSpring(previewX, { stiffness: 140, damping: 24 });
  const springPreviewY = useSpring(previewY, { stiffness: 140, damping: 24 });

  const filteredWorks = useMemo(() => {
    if (activeFilter === "ALL") return PROJECTS;
    return PROJECTS.filter((work) => work.category === activeFilter);
  }, [activeFilter]);

  const handleIndexPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    previewX.set(e.clientX + 28);
    previewY.set(e.clientY - 120);
  };

  return (
    <section
      id="works"
      aria-label="Selected Works"
      className="bg-[#F4F1EA] text-[#181715] py-24 md:py-36 px-6 sm:px-10 md:px-14 lg:px-20 border-t border-[var(--hairline)]"
    >
      <div className="max-w-[1680px] mx-auto">
        {/* Heading + Quiet Subtitle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
          <SplitTextReveal
            as="h2"
            lines={["Selected Works"]}
            className="font-cinema text-[clamp(2.75rem,6vw,5.75rem)] text-[#181715]"
          />

          <p className="font-literary text-base sm:text-lg text-[#666159] max-w-md">
            Private residences, coastal estates, and hospitality sanctuaries crafted in stone,
            lime plaster, and natural daylight.
          </p>
        </div>

        {/* Category Filters & Gallery / Index Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-5 border-t border-b border-[var(--hairline)] mb-16 md:mb-24">
          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-7 sm:gap-10">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`relative pb-1.5 font-whisper transition-colors cursor-pointer ${
                    active ? "text-[#181715]" : "text-[#666159] hover:text-[#181715]"
                  }`}
                >
                  <span>{filter}</span>
                  {active && (
                    <motion.span
                      layoutId="showcase-filter-rule"
                      transition={{ duration: 0.45, ease: LIQUID_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-px bg-[#8A7254]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            role="group"
            aria-label="View mode"
            className="flex items-center gap-6 self-start md:self-auto"
          >
            {(["GALLERY", "INDEX"] as ViewMode[]).map((mode) => {
              const active = viewMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setViewMode(mode);
                    setHoveredWork(null);
                  }}
                  className={`relative pb-1 font-whisper transition-colors cursor-pointer ${
                    active ? "text-[#181715]" : "text-[#666159] hover:text-[#181715]"
                  }`}
                >
                  <span>{mode}</span>
                  {active && (
                    <motion.span
                      layoutId="showcase-mode-rule"
                      transition={{ duration: 0.45, ease: LIQUID_EASE }}
                      className="absolute bottom-0 left-0 right-0 h-px bg-[#181715]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* GALLERY vs INDEX VIEW */}
        <AnimatePresence mode="wait">
          {viewMode === "GALLERY" ? (
            <motion.div
              key="gallery-mode"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.65, ease: LIQUID_EASE }}
            >
              <motion.div
                style={
                  shouldReduceMotion
                    ? undefined
                    : { skewY: smoothSkew, scaleY: smoothScaleY }
                }
                className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-24 md:gap-y-32 items-start will-change-transform"
              >
                <AnimatePresence mode="popLayout">
                  {filteredWorks.map((work, idx) => (
                    <VelocityGalleryCard
                      key={work.slug}
                      work={work}
                      columnPosition={idx % 2 === 0 ? "left" : "right"}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="index-mode"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.65, ease: LIQUID_EASE }}
              onPointerMove={handleIndexPointerMove}
              onPointerLeave={() => setHoveredWork(null)}
              className="relative"
            >
              <div className="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]">
                {filteredWorks.map((work) => (
                  <Link
                    key={work.slug}
                    href={`/projects/${work.slug}`}
                    prefetch
                    data-cursor="OPEN"
                    onMouseEnter={(e) => {
                      previewX.set(e.clientX + 28);
                      previewY.set(e.clientY - 120);
                      setHoveredWork(work);
                    }}
                    onFocus={() => setHoveredWork(work)}
                    onClick={(e) => {
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                        return;
                      }
                      e.preventDefault();
                      morphToProject(work, hoverFrameRef.current || e.currentTarget);
                    }}
                    className="group py-7 sm:py-9 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 hover:bg-[#EAE5DC] transition-colors duration-300 px-3 -mx-3"
                  >
                    <h3 className="font-cinema text-3xl sm:text-5xl text-[#181715] group-hover:text-[#8A7254] transition-colors">
                      {work.title}
                    </h3>

                    <div className="flex items-center gap-8 text-[#666159]">
                      <span className="font-whisper">{work.location}</span>
                      <span className="font-whisper">{work.area}</span>
                      <span className="font-whisper">{work.year}</span>
                      <ArrowUpRight
                        className="w-4 h-4 opacity-0 group-hover:opacity-100 text-[#8A7254] transition-opacity"
                        strokeWidth={1.1}
                      />
                    </div>
                  </Link>
                ))}
              </div>

              {/* Dual-Axis Spring Hover Preview */}
              <AnimatePresence>
                {hoveredWork && (
                  <motion.div
                    ref={hoverFrameRef}
                    key={hoveredWork.slug}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.3, ease: LIQUID_EASE }}
                    style={{ x: springPreviewX, y: springPreviewY }}
                    aria-hidden="true"
                    className="hidden lg:block fixed top-0 left-0 z-30 w-[290px] aspect-[4/3] pointer-events-none bg-[#EAE5DC] overflow-hidden"
                  >
                    <Image
                      src={hoveredWork.heroImage}
                      alt=""
                      fill
                      sizes="290px"
                      className="object-cover object-center"
                    />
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
