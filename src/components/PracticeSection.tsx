"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { STUDIO_CONFIG } from "@/config/studio";
import { IrisRevealImage } from "@/components/IrisRevealImage";
import { SplitTextReveal } from "@/components/SplitTextReveal";

interface PracticeStage {
  roman: string;
  title: string;
  prose: string;
  portraitSrc: string;
  portraitAlt: string;
}

const PRACTICE_STAGES: PracticeStage[] = [
  {
    roman: "I.",
    title: "Site & Climate Immersion",
    prose:
      "Every commission begins in quiet observation on the land—charting monsoon winds, seasonal solar elevation, and native geological contours so the house draws natural shelter from its earth.",
    portraitSrc: "/images/projects/pavilion-of-silence-hero.jpg",
    portraitAlt: "Monastic board-formed concrete passage opening onto coastal monsoon water court",
  },
  {
    roman: "II.",
    title: "Spatial Massing & Light Study",
    prose:
      "Proportion precedes ornament. We sculpt shaded courtyards, deep overhanging soffits, and zenithal skylights that pace afternoon radiance gently across serene horizontal stone planes.",
    portraitSrc: "/images/projects/travertine-gallery-hero.jpg",
    portraitAlt: "Roman travertine portal opening into zenithal skylight room",
  },
  {
    roman: "III.",
    title: "Materiality & Detail Engineering",
    prose:
      "Quarried Deccan basalt, breathable slaked lime plaster, reclaimed Burma teak, and unlacquered brass meet along crisp shadow reveals built to deepen gracefully over decades.",
    portraitSrc: "/images/details/monolith-joinery.jpg",
    portraitAlt: "Seasoned dark timber joinery and honed limestone floor detail",
  },
  {
    roman: "IV.",
    title: "Turnkey Craft & Curation",
    prose:
      "Our studio personally selects quarry stone blocks, oversees mineral plaster slaking on site, and curates furniture, textiles, and silence until the residence is complete.",
    portraitSrc: "/images/projects/chhatarpur-house-hero.jpg",
    portraitAlt: "Chiseled Dholpur stone dining room framing sunlit courtyard palms",
  },
];

const LIQUID_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function PracticeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = PRACTICE_STAGES[activeIndex];

  return (
    <section
      id="practice"
      aria-label="The Practice"
      className="bg-[#EAE5DC] text-[#181715] py-32 md:py-44 px-6 sm:px-10 md:px-14 lg:px-20"
    >
      <div className="max-w-[1680px] mx-auto space-y-28 md:space-y-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* Left Portrait (45%) */}
          <div className="lg:col-span-5 relative aspect-[3/4] w-full overflow-hidden bg-[#F4F1EA]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.portraitSrc}
                initial={{ opacity: 0.15 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.15 }}
                transition={{ duration: 0.65, ease: LIQUID_EASE }}
                className="absolute inset-0"
              >
                <IrisRevealImage
                  src={activeStage.portraitSrc}
                  alt={activeStage.portraitAlt}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  immediate
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 4-Stage Height-Morphing Journey (55%) */}
          <div className="lg:col-span-7 space-y-12">
            <SplitTextReveal
              as="h2"
              lines={["The Practice"]}
              className="font-cinema text-[clamp(2.5rem,4.5vw,4.25rem)] text-[#181715]"
            />

            <div className="space-y-8">
              {PRACTICE_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div key={stage.title} className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-expanded={isActive}
                      className="w-full flex items-baseline gap-5 text-left group cursor-pointer"
                    >
                      <span
                        className={`font-whisper transition-colors ${
                          isActive ? "text-[#8A7254]" : "text-[#666159]"
                        }`}
                      >
                        {stage.roman}
                      </span>
                      <span
                        className={`font-cinema text-3xl sm:text-4xl md:text-5xl transition-colors ${
                          isActive
                            ? "text-[#181715]"
                            : "text-[#666159]/65 group-hover:text-[#181715]"
                        }`}
                      >
                        {stage.title}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.6, ease: LIQUID_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="font-literary text-base sm:text-lg text-[#666159] max-w-[52ch] pl-9 sm:pl-11 pb-2">
                            {stage.prose}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Quiet Authoritative Practice Figures */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-16 border-t border-[var(--hairline)]">
          {STUDIO_CONFIG.metrics.map((metric) => (
            <div key={metric.label} className="space-y-2">
              <p className="font-cinema text-4xl sm:text-5xl text-[#181715]">
                {metric.value}
              </p>
              <p className="font-whisper text-[#666159]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
