"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Maximize2, Sun } from "lucide-react";
import type { ProjectMonograph, SolarMoodKey } from "@/data/projects";
import { ArchitecturalLink } from "@/components/PageCurtain";
import { Lightbox, type LightboxImageItem } from "@/components/Lightbox";
import { ArchitecturalSchematic } from "@/components/ArchitecturalSchematic";
import { SpatialCompareSlider } from "@/components/SpatialCompareSlider";
import { PrintDossierButton } from "@/components/PrintDossierButton";
import { useCommission, type CommissionTypology } from "@/components/CommissionDrawer";

interface ProjectMonographViewProps {
  project: ProjectMonograph;
  nextProject: ProjectMonograph;
  totalProjects: number;
}

const SOLAR_KEYS: SolarMoodKey[] = ["morning", "golden", "dusk"];

function mapCategoryToTypology(category: ProjectMonograph["category"]): CommissionTypology {
  if (category === "COMMERCIAL & HOSPITALITY") return "Boutique Hospitality";
  if (category === "ESTATES & VILLAS") return "Luxury Villa / Estate";
  return "Private Residence";
}

export function ProjectMonographView({
  project,
  nextProject,
  totalProjects,
}: ProjectMonographViewProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [solarKey, setSolarKey] = useState<SolarMoodKey>("morning");
  const { openCommission } = useCommission();

  const activeSolarMood = project.solarMoods[solarKey];

  // Unified ordered gallery list for Zero-Chrome Lightbox across all 3 acts
  const lightboxImages: LightboxImageItem[] = useMemo(() => {
    const items: LightboxImageItem[] = [
      {
        src: project.coverImage,
        alt: project.coverAlt,
        caption: `${project.title} — ${project.shortNote}`,
      },
      {
        src: project.interiorPerspective.src,
        alt: project.interiorPerspective.alt,
        caption: project.interiorPerspective.caption,
      },
      {
        src: project.materialStudy.imageSrc,
        alt: project.materialStudy.imageAlt,
        caption: `${project.materialStudy.title}: ${project.materialStudy.notes}`,
      },
    ];

    for (const plate of project.galleryPlates) {
      if (!items.some((item) => item.src === plate.src)) {
        items.push({
          src: plate.src,
          alt: plate.alt,
          caption: plate.caption,
        });
      }
    }

    return items;
  }, [project]);

  const openPlateInLightbox = (src: string) => {
    const idx = lightboxImages.findIndex((item) => item.src === src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  // Group gallery plates into full-width and diptych pairs
  const galleryGroups = useMemo(() => {
    const groups: Array<
      | { kind: "full"; plate: ProjectMonograph["galleryPlates"][number] }
      | {
          kind: "diptych";
          left: ProjectMonograph["galleryPlates"][number];
          right?: ProjectMonograph["galleryPlates"][number];
        }
    > = [];

    let i = 0;
    while (i < project.galleryPlates.length) {
      const current = project.galleryPlates[i];
      const next = project.galleryPlates[i + 1];
      if (current.layout === "diptych-left" && next?.layout === "diptych-right") {
        groups.push({ kind: "diptych", left: current, right: next });
        i += 2;
      } else {
        groups.push({ kind: "full", plate: current });
        i += 1;
      }
    }
    return groups;
  }, [project.galleryPlates]);

  return (
    <article className="bg-[#F3F0EA] text-[#161514] pt-[76px]">
      {/* ACT I — SPATIAL THESIS & BLUEPRINT LEDGER */}
      <header className="max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pt-10 sm:pt-14 pb-16 md:pb-24">
        {/* Top Breadcrumb Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 pb-10 border-b border-[var(--hairline)]">
          <ArchitecturalLink
            href="/#works"
            curtainLabel="SELECTED WORKS"
            className="group inline-flex items-center gap-3 text-[#625D55] hover:text-[#161514] transition-colors"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
              strokeWidth={1.25}
            />
            <span className="font-meta">ALL SELECTED WORKS</span>
          </ArchitecturalLink>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="font-ledger text-[#7A6A53]">
              MONOGRAPH {project.index} / {String(totalProjects).padStart(2, "0")}
            </span>
            <PrintDossierButton />
            <button
              type="button"
              onClick={() => openCommission(mapCategoryToTypology(project.category))}
              className="hidden sm:inline-block font-meta text-[#161514] border-b border-[#161514]/35 pb-0.5 hover:text-[#7A6A53] hover:border-[#7A6A53] transition-colors cursor-pointer"
            >
              COMMISSION INQUIRY
            </button>
          </div>
        </div>

        {/* Monumental Title & Literary Essay */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-x-12 pt-14 md:pt-20 pb-16 print-break-avoid">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3 text-[#625D55]">
              <span className="font-meta">{project.typology}</span>
              <span>·</span>
              <span className="font-ledger">{project.year}</span>
              <span>·</span>
              <span className="font-ledger text-[#7A6A53]">{project.budgetTier}</span>
            </div>
            <h1 className="font-editorial text-[clamp(2.85rem,6vw,5.5rem)] text-[#161514]">
              {project.title}
            </h1>
          </div>

          <div className="lg:col-span-6 space-y-6 font-prose text-base sm:text-lg text-[#625D55]">
            <p>{project.essay[0]}</p>
            <p>{project.essay[1]}</p>
          </div>
        </div>

        {/* Full-Bleed Hero Plate */}
        <button
          type="button"
          onClick={() => openPlateInLightbox(project.coverImage)}
          data-cursor="VIEW MONOGRAPH"
          aria-label={`Open ${project.title} primary plate in full-screen viewer`}
          className="group relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[78vh] overflow-hidden bg-[#E7E2D8] block cursor-zoom-in print-break-avoid"
        >
          <Image
            src={project.coverImage}
            alt={project.coverAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
          />
          <span className="no-print absolute bottom-4 right-4 px-3 py-2 bg-[#141312]/80 text-[#F3F0EA] font-meta text-[10px] inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3 h-3" strokeWidth={1.25} />
            <span>EXPAND PLATE</span>
          </span>
        </button>

        {/* Horizontal 4-Column Hairline Technical Ledger */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[var(--hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--hairline)] mt-12 print-break-avoid">
          <div className="py-6 sm:pr-6 space-y-2">
            <span className="font-meta text-[#625D55] block">LOCATION</span>
            <p className="text-sm text-[#161514]">{project.location}</p>
            <span className="font-ledger text-[#7A6A53] block">{project.coordinates}</span>
          </div>

          <div className="py-6 sm:px-6 space-y-2">
            <span className="font-meta text-[#625D55] block">PLOT / BUILT-UP AREA</span>
            <p className="font-ledger text-base text-[#161514]">
              {project.scaleSqFt} SQ.FT
            </p>
            <span className="font-meta text-[#625D55] block">
              VALUATION TIER {project.budgetTier}
            </span>
          </div>

          <div className="py-6 sm:px-6 space-y-2">
            <span className="font-meta text-[#625D55] block">ARCHITECTURAL SCOPE</span>
            <p className="text-sm text-[#161514] leading-relaxed">{project.scope}</p>
          </div>

          <div className="py-6 sm:pl-6 space-y-2">
            <span className="font-meta text-[#625D55] block">PRIMARY MATERIAL PALETTE</span>
            <p className="text-sm text-[#161514] leading-relaxed">{project.palette}</p>
          </div>
        </div>
      </header>

      {/* ACT II — SPATIAL CRAFT, SOLAR STUDY & MATERIALITY */}
      <section
        aria-label="Solar atmosphere study and tactile materiality"
        className="max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-16 md:py-24 border-t border-[var(--hairline)] space-y-24"
      >
        <div className="space-y-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <span className="font-meta text-[#625D55]">
              ACT II / SOLAR CYCLE &amp; MATERIAL TACTILITY
            </span>

            {/* Solar Atmosphere Scrubber */}
            <div
              role="group"
              aria-label="Solar cycle lighting atmosphere"
              className="no-print inline-flex flex-wrap border border-[var(--hairline)] bg-[#F3F0EA]"
            >
              {SOLAR_KEYS.map((key) => {
                const mood = project.solarMoods[key];
                const active = solarKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSolarKey(key)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 font-ledger text-[10px] transition-colors cursor-pointer ${
                      active
                        ? "bg-[#141312] text-[#F3F0EA]"
                        : "text-[#625D55] hover:text-[#161514]"
                    }`}
                  >
                    <Sun className="w-3 h-3 text-[#7A6A53]" strokeWidth={1.25} />
                    <span>{mood.timeLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left (~65%): Perspective graded dynamically by Solar Scrubber */}
            <div className="lg:col-span-8 space-y-5">
              <button
                type="button"
                onClick={() => openPlateInLightbox(project.interiorPerspective.src)}
                data-cursor="VIEW MONOGRAPH"
                aria-label="Inspect interior spatial perspective in lightbox"
                className="group relative w-full aspect-[4/3] overflow-hidden bg-[#E7E2D8] block cursor-zoom-in"
              >
                <div
                  style={{ filter: activeSolarMood.filterCss }}
                  className="absolute inset-0 transition-[filter] duration-700 ease-out"
                >
                  <Image
                    src={project.interiorPerspective.src}
                    alt={project.interiorPerspective.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                  />
                </div>

                {/* Optical Color Temperature Wash */}
                <div
                  aria-hidden="true"
                  style={{ backgroundColor: activeSolarMood.overlayTint }}
                  className="pointer-events-none absolute inset-0 transition-colors duration-700"
                />

                <span className="no-print absolute top-4 left-4 px-3 py-1.5 bg-[#141312]/80 text-[#F3F0EA] font-ledger text-[10px]">
                  {activeSolarMood.timeLabel}
                </span>

                <span className="no-print absolute bottom-4 right-4 px-3 py-2 bg-[#141312]/80 text-[#F3F0EA] font-meta text-[10px] inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3 h-3" strokeWidth={1.25} />
                  <span>EXPAND</span>
                </span>
              </button>

              <div className="border-t border-[var(--hairline)] pt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <span className="font-meta text-[#7A6A53] block">
                    {activeSolarMood.title}
                  </span>
                  <p className="font-prose text-sm sm:text-base text-[#625D55]">
                    {activeSolarMood.commentary}
                  </p>
                </div>
                <span className="font-ledger text-[#7A6A53] shrink-0">SOLAR STUDY</span>
              </div>
            </div>

            {/* Right (~35%): Schematic Section + Tactile Material Study */}
            <div className="lg:col-span-4 space-y-8">
              <ArchitecturalSchematic schematic={project.schematic} />

              <div className="border border-[var(--hairline)] bg-[#F3F0EA] p-5 space-y-4">
                <div className="flex items-center justify-between text-[#625D55]">
                  <span className="font-meta">MATERIAL TACTILITY</span>
                  <span className="font-ledger text-[#7A6A53]">1:1 STUDY</span>
                </div>

                <button
                  type="button"
                  onClick={() => openPlateInLightbox(project.materialStudy.imageSrc)}
                  data-cursor="EXPLORE"
                  aria-label={`Inspect material study: ${project.materialStudy.title}`}
                  className="group relative w-full aspect-square overflow-hidden bg-[#E7E2D8] block cursor-zoom-in"
                >
                  <Image
                    src={project.materialStudy.imageSrc}
                    alt={project.materialStudy.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 30vw"
                    className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </button>

                <div className="space-y-2 pt-1">
                  <h3 className="font-editorial text-2xl text-[#161514]">
                    {project.materialStudy.title}
                  </h3>
                  <p className="font-prose text-xs sm:text-sm text-[#625D55]">
                    {project.materialStudy.notes}
                  </p>
                  <p className="font-ledger text-[10px] text-[#7A6A53] pt-2 border-t border-[var(--hairline)]">
                    {project.materialStudy.quarryAndFinish}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Wireframe-to-Reality Scrubber for this Project */}
        <div className="no-print pt-12 border-t border-[var(--hairline)]">
          <SpatialCompareSlider
            project={project}
            title={`Blueprint to Execution — ${project.title}`}
            subtitle="Slide across the hairline datum to examine how structural drafting lines materialize into stone and light."
          />
        </div>
      </section>

      {/* ACT III — UNINTERRUPTED EXHIBITION GALLERY */}
      <section
        aria-label="Archival exhibition plates"
        className="max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-20 md:py-28 border-t border-[var(--hairline)]"
      >
        <div className="flex items-center justify-between gap-4 mb-16">
          <span className="font-meta text-[#625D55]">ACT III / EXHIBITION PLATES</span>
          <span className="no-print font-meta text-[#625D55]">
            CLICK ANY PLATE FOR FULL-SCREEN VIEWER
          </span>
        </div>

        <div className="space-y-24">
          {galleryGroups.map((group, groupIdx) => {
            if (group.kind === "full") {
              const { plate } = group;
              const plateAspect =
                plate.aspect === "portrait"
                  ? "aspect-[3/4] max-w-4xl mx-auto"
                  : "aspect-[16/10] w-full";
              return (
                <figure key={plate.id} className="space-y-4 print-break-avoid">
                  <button
                    type="button"
                    onClick={() => openPlateInLightbox(plate.src)}
                    data-cursor="VIEW MONOGRAPH"
                    className={`group relative ${plateAspect} overflow-hidden bg-[#E7E2D8] block cursor-zoom-in`}
                  >
                    <Image
                      src={plate.src}
                      alt={plate.alt}
                      fill
                      sizes="100vw"
                      className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                    />
                    <span className="no-print absolute bottom-4 right-4 px-3 py-2 bg-[#141312]/80 text-[#F3F0EA] font-meta text-[10px] inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3 h-3" strokeWidth={1.25} />
                      <span>LIGHTBOX</span>
                    </span>
                  </button>
                  <figcaption
                    className={`flex items-baseline justify-between gap-6 border-t border-[var(--hairline)] pt-3.5 ${
                      plate.aspect === "portrait" ? "max-w-4xl mx-auto" : ""
                    }`}
                  >
                    <span className="font-prose text-sm sm:text-base text-[#625D55]">
                      {plate.caption}
                    </span>
                    <span className="font-ledger text-[#7A6A53] shrink-0">
                      PLATE {String(groupIdx + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              );
            }

            return (
              <div
                key={group.left.id}
                className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-start print-break-avoid"
              >
                {[group.left, group.right].map((plate, subIdx) =>
                  plate ? (
                    <figure key={plate.id} className="space-y-4">
                      <button
                        type="button"
                        onClick={() => openPlateInLightbox(plate.src)}
                        data-cursor="VIEW MONOGRAPH"
                        className={`group relative w-full ${
                          plate.aspect === "portrait"
                            ? "aspect-[3/4]"
                            : plate.aspect === "square"
                            ? "aspect-square"
                            : "aspect-[4/3]"
                        } overflow-hidden bg-[#E7E2D8] block cursor-zoom-in`}
                      >
                        <Image
                          src={plate.src}
                          alt={plate.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 48vw"
                          className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                        />
                        <span className="no-print absolute bottom-4 right-4 px-3 py-2 bg-[#141312]/80 text-[#F3F0EA] font-meta text-[10px] inline-flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-3 h-3" strokeWidth={1.25} />
                          <span>LIGHTBOX</span>
                        </span>
                      </button>
                      <figcaption className="flex items-baseline justify-between gap-4 border-t border-[var(--hairline)] pt-3.5">
                        <span className="font-prose text-sm sm:text-base text-[#625D55]">
                          {plate.caption}
                        </span>
                        <span className="font-ledger text-[#7A6A53] shrink-0">
                          {groupIdx + 1}.{subIdx + 1}
                        </span>
                      </figcaption>
                    </figure>
                  ) : null
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* NEXT MONOGRAPH SEAMLESS CURATED REDIRECTION BAND */}
      <ArchitecturalLink
        href={`/projects/${nextProject.slug}`}
        curtainLabel={nextProject.title}
        data-cursor="VIEW MONOGRAPH"
        className="no-print group block bg-[#E7E2D8] text-[#161514] border-t border-[var(--hairline)] hover:bg-[#141312] hover:text-[#F3F0EA] transition-colors duration-500"
      >
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="font-meta text-[#7A6A53] group-hover:text-[#E7E2D8]/70 transition-colors">
                NEXT MONOGRAPH
              </span>
              <span className="font-ledger text-[#625D55] group-hover:text-[#F3F0EA]/55 transition-colors">
                {nextProject.index}
              </span>
            </div>

            <div className="flex items-baseline gap-4">
              <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl">
                {nextProject.title}
              </h2>
              <ArrowUpRight
                className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                strokeWidth={1.25}
              />
            </div>

            <p className="font-meta text-[#625D55] group-hover:text-[#F3F0EA]/65 transition-colors">
              {nextProject.location} · {nextProject.scaleSqFt} SQ.FT
            </p>
          </div>

          <div className="relative w-full md:w-72 aspect-[4/3] overflow-hidden bg-[#141312] border border-[var(--hairline)] shrink-0">
            <Image
              src={nextProject.coverImage}
              alt={nextProject.coverAlt}
              fill
              sizes="(max-width: 768px) 100vw, 288px"
              className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          </div>
        </div>
      </ArchitecturalLink>

      {/* ZERO-CHROME FULL-SCREEN LIGHTBOX */}
      <Lightbox
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </article>
  );
}
