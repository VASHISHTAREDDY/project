"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECTS, type ArchitecturalWork, type WorkCategory } from "@/data/projects";
import { ArchitecturalLink } from "@/components/PageCurtain";
import { useSmoothScroll } from "@/components/SmoothScroll";

type FilterOption = "ALL" | WorkCategory;

const FILTERS: FilterOption[] = ["ALL", "RESIDENCES", "VILLAS", "HOSPITALITY"];
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HorizontalWorksGallery() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("ALL");
  const [indexOpen, setIndexOpen] = useState(false);
  const [hoveredWork, setHoveredWork] = useState<ArchitecturalWork>(PROJECTS[0]);
  const [maxTranslate, setMaxTranslate] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { setLocked } = useSmoothScroll();

  const filteredWorks = useMemo(() => {
    if (activeFilter === "ALL") return PROJECTS;
    return PROJECTS.filter((work) => work.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const overflow = Math.max(0, trackRef.current.scrollWidth - window.innerWidth);
      setMaxTranslate(overflow);
    };

    const raf = requestAnimationFrame(measure);
    const observer = new ResizeObserver(measure);
    if (trackRef.current) {
      observer.observe(trackRef.current);
    }
    window.addEventListener("resize", measure);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [filteredWorks]);

  useEffect(() => {
    setLocked(indexOpen);
    return () => setLocked(false);
  }, [indexOpen, setLocked]);

  useEffect(() => {
    if (!indexOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndexOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [indexOpen]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  // Responsive sticky track scroll distance (~300vh for full 6-work exhibition)
  const stickyHeightVh =
    activeFilter === "ALL" ? 300 : Math.max(150, filteredWorks.length * 60);

  return (
    <section
      id="works"
      aria-label="Selected Works Spatial Gallery"
      className="bg-[#0E0D0C] text-[#F5F2EB]"
    >
      {/* DESKTOP STICKY HORIZONTAL EXHIBITION (>= 768px) */}
      <div
        ref={containerRef}
        style={{ height: `${stickyHeightVh}vh` }}
        className="hidden md:block relative"
      >
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-between pt-24 pb-10">
          {/* Minimal Filter & Index Trigger Bar */}
          <div className="max-w-[1680px] w-full mx-auto px-10 lg:px-20 flex items-center justify-between gap-6 z-20">
            <div role="tablist" aria-label="Filter projects" className="flex items-center gap-8">
              {FILTERS.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`font-whisper pb-1 border-b transition-colors cursor-pointer ${
                      active
                        ? "text-[#F5F2EB] border-[#9C8265]"
                        : "text-[#F5F2EB]/45 border-transparent hover:text-[#F5F2EB]/85"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIndexOpen(true)}
              className="font-whisper text-[#F5F2EB]/75 hover:text-[#9C8265] transition-colors cursor-pointer"
            >
              VIEW FULL INDEX
            </button>
          </div>

          {/* Horizontal Spatial Track */}
          <div className="flex-1 flex items-center overflow-hidden">
            <motion.div
              ref={trackRef}
              style={shouldReduceMotion ? undefined : { x }}
              className="flex w-max shrink-0 items-center gap-16 lg:gap-24 px-10 lg:px-20 will-change-transform"
            >
              {filteredWorks.map((work) => (
                <article key={work.slug} className="w-[68vw] shrink-0">
                  <ArchitecturalLink
                    href={`/projects/${work.slug}`}
                    curtainLabel={work.title}
                    className="group relative block"
                  >
                    <div className="relative w-full h-[66vh] lg:h-[72vh] overflow-hidden bg-[#151413]">
                      <Image
                        src={work.heroImage}
                        alt={work.heroAlt}
                        fill
                        loading="eager"
                        sizes="70vw"
                        className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/80 via-transparent to-transparent"
                      />

                      {/* Overlapping Oversized Serif Title & Quiet Location Caption */}
                      <div className="absolute inset-x-0 bottom-0 p-8 lg:p-12 flex items-end justify-between gap-6">
                        <div className="space-y-3">
                          <p className="font-whisper text-[#F5F2EB]/75">
                            {work.index} — {work.location} · {work.year}
                          </p>
                          <h2 className="font-cinema text-[clamp(2.6rem,4.8vw,5.25rem)] text-[#F5F2EB] group-hover:text-[#F5F2EB]/90 transition-colors">
                            {work.title}
                          </h2>
                        </div>

                        <ArrowUpRight
                          className="w-6 h-6 text-[#9C8265] shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                          strokeWidth={1.1}
                        />
                      </div>
                    </div>
                  </ArchitecturalLink>
                </article>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* MOBILE VERTICAL FULL-BLEED EXHIBITION (< 768px) */}
      <div className="block md:hidden pt-20 pb-24">
        <div className="px-6 pb-10 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <span className="font-whisper text-[#9C8265]">SELECTED WORKS</span>
            <button
              type="button"
              onClick={() => setIndexOpen(true)}
              className="font-whisper text-[#F5F2EB]/75 underline underline-offset-4 decoration-[#9C8265] cursor-pointer"
            >
              VIEW FULL INDEX
            </button>
          </div>

          <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-5">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`font-whisper pb-1 border-b transition-colors cursor-pointer ${
                    active
                      ? "text-[#F5F2EB] border-[#9C8265]"
                      : "text-[#F5F2EB]/45 border-transparent"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-20">
          {filteredWorks.map((work) => (
            <article key={work.slug}>
              <ArchitecturalLink
                href={`/projects/${work.slug}`}
                curtainLabel={work.title}
                className="block group"
              >
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#151413]">
                  <Image
                    src={work.heroImage}
                    alt={work.heroAlt}
                    fill
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/80 via-transparent to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 space-y-2">
                    <p className="font-whisper text-[#F5F2EB]/75">
                      {work.index} — {work.location} · {work.year}
                    </p>
                    <h2 className="font-cinema text-4xl text-[#F5F2EB]">{work.title}</h2>
                  </div>
                </div>
              </ArchitecturalLink>
            </article>
          ))}
        </div>
      </div>

      {/* FULL-SCREEN ARCHITECTURAL INDEX OVERLAY */}
      <AnimatePresence>
        {indexOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Full Architectural Index"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            data-lenis-prevent
            className="fixed inset-0 z-50 bg-[#0E0D0C] text-[#F5F2EB] overflow-y-auto flex flex-col justify-between"
          >
            {/* Hover Cross-Fading Background Photograph */}
            <AnimatePresence>
              <motion.div
                key={hoveredWork.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.28 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                aria-hidden="true"
                className="pointer-events-none fixed inset-0"
              >
                <Image
                  src={hoveredWork.heroImage}
                  alt=""
                  fill
                  sizes="100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-[#0E0D0C]/45" />
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 max-w-[1680px] w-full mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-8 flex items-center justify-between">
              <span className="font-whisper text-[#9C8265]">ARCHITECTURAL INDEX</span>
              <button
                type="button"
                onClick={() => setIndexOpen(false)}
                aria-label="Close full index"
                className="inline-flex items-center gap-2 font-whisper text-[#F5F2EB]/80 hover:text-[#F5F2EB] cursor-pointer"
              >
                <span>CLOSE</span>
                <X className="w-4 h-4" strokeWidth={1.1} />
              </button>
            </div>

            <nav
              aria-label="All architectural commissions"
              className="relative z-10 max-w-[1680px] w-full mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-8 my-auto divide-y divide-[var(--rule-light)]"
            >
              {PROJECTS.map((work) => (
                <ArchitecturalLink
                  key={work.slug}
                  href={`/projects/${work.slug}`}
                  curtainLabel={work.title}
                  onClick={() => setIndexOpen(false)}
                  onMouseEnter={() => setHoveredWork(work)}
                  onFocus={() => setHoveredWork(work)}
                  className="group py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 transition-opacity hover:opacity-100"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-whisper text-[#9C8265]">{work.index}</span>
                    <span className="font-cinema text-3xl sm:text-5xl md:text-6xl text-[#F5F2EB] group-hover:text-[#9C8265] transition-colors">
                      {work.title}
                    </span>
                  </div>

                  <div className="flex items-center gap-6 pl-10 sm:pl-0">
                    <span className="font-whisper text-[#F5F2EB]/60">
                      {work.location} · {work.year}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#9C8265] opacity-0 group-hover:opacity-100 transition-opacity"
                      strokeWidth={1.1}
                    />
                  </div>
                </ArchitecturalLink>
              ))}
            </nav>

            <div className="relative z-10 max-w-[1680px] w-full mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-6">
              <span className="font-whisper text-[#F5F2EB]/45">
                SELECT ANY WORK TO ENTER MONOGRAPH
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
