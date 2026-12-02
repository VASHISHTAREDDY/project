"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ArchitecturalWork, AtmosphereMode } from "@/data/projects";
import { ArchitecturalLink } from "@/components/PageCurtain";
import { Lightbox, type LightboxSlide } from "@/components/Lightbox";

interface ProjectMonographViewProps {
  project: ArchitecturalWork;
  nextProject: ArchitecturalWork;
}

export function ProjectMonographView({
  project,
  nextProject,
}: ProjectMonographViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [atmosphereMode, setAtmosphereMode] = useState<AtmosphereMode>("daylight");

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
      {/* FULL-BLEED 90VH OPENING */}
      <header className="relative h-[90vh] min-h-[580px] w-full overflow-hidden bg-[#0E0D0C] text-[#F5F2EB]">
        <button
          type="button"
          onClick={() => openLightbox(project.heroImage)}
          aria-label={`View ${project.title} opening frame`}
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
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0D0C]/55 via-transparent to-[#0E0D0C]/75"
          />
        </button>

        {/* Overlaid Navigation & Monumental Title */}
        <div className="pointer-events-none absolute inset-0 max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 pt-24 pb-12 sm:pb-16 flex flex-col justify-between">
          <div className="pointer-events-auto">
            <ArchitecturalLink
              href="/#works"
              curtainLabel="Selected Works"
              className="group inline-flex items-center gap-3 font-whisper text-[#F5F2EB]/80 hover:text-[#F5F2EB] transition-colors"
            >
              <ArrowLeft
                className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5"
                strokeWidth={1.15}
              />
              <span>ALL WORKS</span>
            </ArchitecturalLink>
          </div>

          <div className="space-y-4">
            <p className="font-whisper text-[#F5F2EB]/75">
              {project.location} · {project.year}
            </p>
            <h1 className="font-cinema text-[clamp(3.25rem,8vw,8.5rem)] text-[#F5F2EB] max-w-5xl">
              {project.title}
            </h1>
          </div>
        </div>
      </header>

      {/* WARM LIMESTONE STORY, SPECS, DAYLIGHT/DUSK & PHOTOGRAPHY SEQUENCE */}
      <div className="bg-[#F5F2EB] text-[#121110]">
        {/* Editorial Story & Minimal 4-Line Specs */}
        <section className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-24 md:py-36 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          <div className="lg:col-span-7 space-y-7 font-literary text-lg sm:text-xl text-[#121110]/85 max-w-[52ch]">
            <p>{project.essay[0]}</p>
            <p>{project.essay[1]}</p>
          </div>

          <dl className="lg:col-span-5 space-y-6 pt-2 lg:pt-0">
            <div className="flex justify-between gap-6 border-b border-[var(--rule-dark)] pb-4">
              <dt className="font-whisper text-[#6C665E]">LOCATION</dt>
              <dd className="text-sm text-[#121110] text-right">{project.location}</dd>
            </div>
            <div className="flex justify-between gap-6 border-b border-[var(--rule-dark)] pb-4">
              <dt className="font-whisper text-[#6C665E]">BUILT-UP AREA</dt>
              <dd className="text-sm text-[#121110] text-right">{project.area}</dd>
            </div>
            <div className="flex justify-between gap-6 border-b border-[var(--rule-dark)] pb-4">
              <dt className="font-whisper text-[#6C665E]">YEAR</dt>
              <dd className="text-sm text-[#121110] text-right">{project.year}</dd>
            </div>
            <div className="flex justify-between gap-6 border-b border-[var(--rule-dark)] pb-4">
              <dt className="font-whisper text-[#6C665E] shrink-0">MATERIALS</dt>
              <dd className="text-sm text-[#121110] text-right max-w-xs">
                {project.materials}
              </dd>
            </div>
          </dl>
        </section>

        {/* Interactive Daylight / Dusk Atmosphere Switcher + Primary Interior Frame */}
        <section className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 pb-24 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Atmosphere lighting switcher"
              className="inline-flex self-start border border-[var(--rule-dark)]"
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
                        ? "bg-[#0E0D0C] text-[#F5F2EB]"
                        : "bg-transparent text-[#6C665E] hover:text-[#121110]"
                    }`}
                  >
                    {project.atmosphere[mode].label}
                  </button>
                );
              })}
            </div>

            <p className="font-literary text-sm sm:text-base text-[#6C665E] max-w-xl">
              {activeMood.note}
            </p>
          </div>

          <button
            type="button"
            onClick={() => openLightbox(project.leadInterior.src)}
            aria-label="Open interior perspective in lightbox"
            className="relative w-full aspect-[16/10] overflow-hidden bg-[#E7E2D8] block cursor-zoom-in"
          >
            <div
              style={{ filter: activeMood.filterCss }}
              className="absolute inset-0 transition-[filter] duration-700 ease-out"
            >
              <Image
                src={project.leadInterior.src}
                alt={project.leadInterior.alt}
                fill
                sizes="100vw"
                className="object-cover object-center"
              />
            </div>
            <div
              aria-hidden="true"
              style={{ backgroundColor: activeMood.overlayTint }}
              className="pointer-events-none absolute inset-0 transition-colors duration-700"
            />
          </button>
        </section>

        {/* Uninterrupted Full-Bleed & Diptych Photography Sequence */}
        <section className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 pb-28 md:pb-36">
          <div className="space-y-24">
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
                      className={`group relative ${aspectClass} overflow-hidden bg-[#E7E2D8] block cursor-zoom-in`}
                    >
                      <Image
                        src={frame.src}
                        alt={frame.alt}
                        fill
                        sizes="100vw"
                        className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                      />
                    </button>
                    <figcaption
                      className={`font-literary text-sm text-[#6C665E] ${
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
                          className={`group relative w-full ${
                            frame.aspect === "portrait"
                              ? "aspect-[3/4]"
                              : frame.aspect === "square"
                              ? "aspect-square"
                              : "aspect-[4/3]"
                          } overflow-hidden bg-[#E7E2D8] block cursor-zoom-in`}
                        >
                          <Image
                            src={frame.src}
                            alt={frame.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 48vw"
                            className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                          />
                        </button>
                        <figcaption className="font-literary text-sm text-[#6C665E]">
                          {frame.note}
                        </figcaption>
                      </figure>
                    ) : null
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* ENDLESS NEXT-WORK OBSIDIAN BANNER */}
      <ArchitecturalLink
        href={`/projects/${nextProject.slug}`}
        curtainLabel={nextProject.title}
        className="group block bg-[#0E0D0C] text-[#F5F2EB] border-t border-[var(--rule-light)]"
      >
        <div className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 py-20 md:py-28 flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div className="space-y-4">
            <span className="font-whisper text-[#9C8265] block">NEXT WORK</span>
            <div className="flex items-baseline gap-4">
              <h2 className="font-cinema text-4xl sm:text-6xl md:text-7xl text-[#F5F2EB] group-hover:text-[#9C8265] transition-colors">
                {nextProject.title}
              </h2>
              <ArrowUpRight
                className="w-6 h-6 text-[#9C8265] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.1}
              />
            </div>
            <p className="font-whisper text-[#F5F2EB]/60">
              {nextProject.location} · {nextProject.year}
            </p>
          </div>

          <div className="relative w-full md:w-80 aspect-[16/10] overflow-hidden bg-[#151413] shrink-0">
            <Image
              src={nextProject.heroImage}
              alt={nextProject.heroAlt}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          </div>
        </div>
      </ArchitecturalLink>

      {/* DISTRACTION-FREE LIGHTBOX */}
      <Lightbox
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </article>
  );
}
