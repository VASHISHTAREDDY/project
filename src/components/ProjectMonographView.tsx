"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ArchitecturalWork, AtmosphereMode } from "@/data/projects";
import { useSpatialMorph } from "@/components/SpatialMorph";
import { IrisRevealImage } from "@/components/IrisRevealImage";
import { SplitTextReveal } from "@/components/SplitTextReveal";
import { Lightbox, type LightboxSlide } from "@/components/Lightbox";

interface ProjectMonographViewProps {
  project: ArchitecturalWork;
  nextProject: ArchitecturalWork;
}

const LIQUID_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function ProjectMonographView({
  project,
  nextProject,
}: ProjectMonographViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [atmosphereMode, setAtmosphereMode] = useState<AtmosphereMode>("daylight");

  const heroFrameRef = useRef<HTMLDivElement>(null);
  const nextFrameRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { morphBackToGallery, morphToProject } = useSpatialMorph();

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const rawSkew = useTransform(scrollVelocity, [-2400, 0, 2400], [-1.0, 0, 1.0]);
  const smoothSkew = useSpring(rawSkew, { stiffness: 120, damping: 28, mass: 0.6 });

  const activeMood = project.atmosphere[atmosphereMode];

  const slides: LightboxSlide[] = useMemo(() => {
    const list: LightboxSlide[] = [
      {
        src: project.heroImage,
        alt: project.heroAlt,
        note: `${project.title} — ${project.location}, ${project.year}.`,
      },
      {
        src: project.leadInterior.src,
        alt: project.leadInterior.alt,
        note: activeMood.note,
      },
    ];

    for (const frame of project.frames) {
      if (!list.some((item) => item.src === frame.src)) {
        list.push({
          src: frame.src,
          alt: frame.alt,
          note: frame.note,
        });
      }
    }

    return list;
  }, [activeMood.note, project]);

  const openLightbox = (src: string) => {
    const idx = slides.findIndex((slide) => slide.src === src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const frameGroups = useMemo(() => {
    const groups: Array<
      | { kind: "full"; frame: ArchitecturalWork["frames"][number] }
      | {
          kind: "diptych";
          left: ArchitecturalWork["frames"][number];
          right?: ArchitecturalWork["frames"][number];
        }
    > = [];

    let i = 0;
    while (i < project.frames.length) {
      const current = project.frames[i];
      const next = project.frames[i + 1];
      if (current.layout === "diptych-left" && next?.layout === "diptych-right") {
        groups.push({ kind: "diptych", left: current, right: next });
        i += 2;
      } else {
        groups.push({ kind: "full", frame: current });
        i += 1;
      }
    }
    return groups;
  }, [project.frames]);

  return (
    <article>
      {/* SHARED-ELEMENT RECEIVING 90VH HERO */}
      <header className="relative h-[90vh] min-h-[580px] w-full overflow-hidden bg-[#121110] text-[#F4F1EA]">
        <div ref={heroFrameRef} className="w-full h-full">
          <motion.button
            type="button"
            layoutId={`project-image-${project.slug}`}
            transition={{ duration: 0.95, ease: LIQUID_EASE }}
            onClick={() => openLightbox(project.heroImage)}
            data-cursor="OPEN"
            aria-label={`View ${project.title} in full screen`}
            className="relative w-full h-full block cursor-zoom-in"
          >
            <Image
              src={project.heroImage}
              alt={project.heroAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#121110]/55 via-transparent to-[#121110]/75"
            />
          </motion.button>
        </div>

        {/* Overlaid Navigation & SplitText Title */}
        <div className="pointer-events-none absolute inset-0 max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 pt-24 pb-12 sm:pb-16 flex flex-col justify-between">
          <div className="pointer-events-auto">
            <Link
              href="/#works"
              data-magnetic
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                morphBackToGallery(project, heroFrameRef.current);
              }}
              className="group inline-flex items-center gap-3 font-whisper text-[#F4F1EA]/85 hover:text-[#F4F1EA] transition-colors"
            >
              <ArrowLeft
                className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1"
                strokeWidth={1.15}
              />
              <span>ALL WORKS</span>
            </Link>
          </div>

          <div className="space-y-4">
            <p className="font-whisper text-[#F4F1EA]/75">
              {project.location} · {project.year}
            </p>
            <SplitTextReveal
              as="h1"
              immediate
              delayOffset={0.2}
              lines={[project.title]}
              className="font-cinema text-[clamp(3.15rem,8vw,8.5rem)] text-[#F4F1EA] max-w-5xl"
            />
          </div>
        </div>
      </header>

      {/* WARM CANVAS STORY, SPECS, DAYLIGHT/DUSK & GALLERY SEQUENCE */}
      <div className="bg-[#F4F1EA] text-[#181715]">
        {/* 2-Column Editorial Story & 4-Line Spec List */}
        <section className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-24 md:py-36 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          <div className="lg:col-span-7 space-y-7 font-literary text-lg sm:text-xl text-[#181715]/85 max-w-[52ch]">
            <p>{project.essay[0]}</p>
            <p>{project.essay[1]}</p>
          </div>

          <dl className="lg:col-span-5 space-y-6 pt-2 lg:pt-0">
            <div className="flex justify-between gap-6 border-b border-[var(--hairline)] pb-4">
              <dt className="font-whisper text-[#666159]">LOCATION</dt>
              <dd className="text-sm text-[#181715] text-right">{project.location}</dd>
            </div>
            <div className="flex justify-between gap-6 border-b border-[var(--hairline)] pb-4">
              <dt className="font-whisper text-[#666159]">BUILT-UP AREA</dt>
              <dd className="text-sm text-[#181715] text-right">{project.area}</dd>
            </div>
            <div className="flex justify-between gap-6 border-b border-[var(--hairline)] pb-4">
              <dt className="font-whisper text-[#666159]">YEAR</dt>
              <dd className="text-sm text-[#181715] text-right">{project.year}</dd>
            </div>
            <div className="flex justify-between gap-6 border-b border-[var(--hairline)] pb-4">
              <dt className="font-whisper text-[#666159] shrink-0">MATERIALS</dt>
              <dd className="text-sm text-[#181715] text-right max-w-xs">
                {project.materials}
              </dd>
            </div>
          </dl>
        </section>

        {/* Daylight / Dusk Mood Toggle + Lead Interior Frame */}
        <section className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 pb-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Lighting atmosphere"
              className="inline-flex self-start border border-[var(--hairline)]"
            >
              {(["daylight", "dusk"] as AtmosphereMode[]).map((mode) => {
                const active = atmosphereMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAtmosphereMode(mode)}
                    aria-pressed={active}
                    className={`px-5 py-2.5 font-whisper transition-colors cursor-pointer ${
                      active
                        ? "bg-[#121110] text-[#F4F1EA]"
                        : "bg-transparent text-[#666159] hover:text-[#181715]"
                    }`}
                  >
                    {project.atmosphere[mode].label}
                  </button>
                );
              })}
            </div>

            <p className="font-literary text-sm sm:text-base text-[#666159] max-w-xl">
              {activeMood.note}
            </p>
          </div>

          <button
            type="button"
            onClick={() => openLightbox(project.leadInterior.src)}
            data-cursor="OPEN"
            aria-label="Open interior frame in lightbox"
            className="relative w-full aspect-[16/10] overflow-hidden bg-[#EAE5DC] block cursor-zoom-in"
          >
            <div
              style={{ filter: activeMood.filterCss }}
              className="w-full h-full transition-[filter] duration-700 ease-out"
            >
              <IrisRevealImage
                src={project.leadInterior.src}
                alt={project.leadInterior.alt}
                sizes="100vw"
              />
            </div>
            <div
              aria-hidden="true"
              style={{ backgroundColor: activeMood.overlayTint }}
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
            />
          </button>
        </section>

        {/* Full-Width & Diptych Gallery Sequence with Velocity Skew */}
        <section className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 pb-28 md:pb-36">
          <motion.div
            style={shouldReduceMotion ? undefined : { skewY: smoothSkew }}
            className="space-y-24 will-change-transform"
          >
            {frameGroups.map((group) => {
              if (group.kind === "full") {
                const { frame } = group;
                const aspectClass =
                  frame.aspect === "portrait"
                    ? "aspect-[3/4] max-w-4xl mx-auto"
                    : "aspect-[16/10] w-full";
                return (
                  <figure key={frame.id} className="space-y-4">
                    <button
                      type="button"
                      onClick={() => openLightbox(frame.src)}
                      data-cursor="OPEN"
                      className={`group relative ${aspectClass} overflow-hidden bg-[#EAE5DC] block cursor-zoom-in`}
                    >
                      <IrisRevealImage
                        src={frame.src}
                        alt={frame.alt}
                        sizes="100vw"
                        imgClassName="transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
                      />
                    </button>
                    <figcaption
                      className={`font-literary text-sm text-[#666159] ${
                        frame.aspect === "portrait" ? "max-w-4xl mx-auto" : ""
                      }`}
                    >
                      {frame.note}
                    </figcaption>
                  </figure>
                );
              }

              return (
                <div
                  key={group.left.id}
                  className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start"
                >
                  {[group.left, group.right].map((frame) =>
                    frame ? (
                      <figure key={frame.id} className="space-y-4">
                        <button
                          type="button"
                          onClick={() => openLightbox(frame.src)}
                          data-cursor="OPEN"
                          className={`group relative w-full ${
                            frame.aspect === "portrait"
                              ? "aspect-[3/4]"
                              : frame.aspect === "square"
                              ? "aspect-square"
                              : "aspect-[4/3]"
                          } overflow-hidden bg-[#EAE5DC] block cursor-zoom-in`}
                        >
                          <IrisRevealImage
                            src={frame.src}
                            alt={frame.alt}
                            sizes="(max-width: 768px) 100vw, 48vw"
                            imgClassName="transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
                          />
                        </button>
                        <figcaption className="font-literary text-sm text-[#666159]">
                          {frame.note}
                        </figcaption>
                      </figure>
                    ) : null
                  )}
                </div>
              );
            })}
          </motion.div>
        </section>
      </div>

      {/* NEXT WORK SHARED-MORPH LOOP */}
      <Link
        href={`/projects/${nextProject.slug}`}
        prefetch
        data-cursor="NEXT"
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          morphToProject(nextProject, nextFrameRef.current);
        }}
        className="group block bg-[#121110] text-[#F4F1EA] border-t border-[var(--hairline-light)]"
      >
        <div className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-20 md:py-28 flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div className="space-y-4">
            <span className="font-whisper text-[#8A7254] block">NEXT WORK</span>
            <div className="flex items-baseline gap-4">
              <h2 className="font-cinema text-4xl sm:text-6xl md:text-7xl text-[#F4F1EA] group-hover:text-[#8A7254] transition-colors">
                {nextProject.title}
              </h2>
              <ArrowUpRight
                className="w-6 h-6 text-[#8A7254] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.1}
              />
            </div>
            <p className="font-whisper text-[#F4F1EA]/60">
              {nextProject.location} · {nextProject.year}
            </p>
          </div>

          <div
            ref={nextFrameRef}
            className="relative w-full md:w-80 aspect-[16/10] overflow-hidden bg-[#181715] shrink-0"
          >
            <Image
              src={nextProject.heroImage}
              alt={nextProject.heroAlt}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
            />
          </div>
        </div>
      </Link>

      <Lightbox
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </article>
  );
}
