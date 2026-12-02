"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { STUDIO_CONFIG } from "@/config/studio";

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
      "Every commission begins in stillness on the raw plot—charting monsoon winds, seasonal solar angles, and natural stone contours so the building draws quiet shelter from its own earth.",
    portraitSrc: "/images/projects/pavilion-of-silence-hero.jpg",
    portraitAlt: "Monastic board-formed concrete corridor framing misty coastal palms",
  },
  {
    roman: "II.",
    title: "Spatial Massing & Light Study",
    prose:
      "Proportion precedes ornament. We carve courtyards, deep overhanging eaves, and zenithal skylights that pace afternoon radiance gently across calm horizontal volumes.",
    portraitSrc: "/images/projects/travertine-gallery-hero.jpg",
    portraitAlt: "Roman travertine portal opening into zenithal skylight room",
  },
  {
    roman: "III.",
    title: "Materiality & Detail Engineering",
    prose:
      "Quarried basalt, breathable slaked lime plaster, reclaimed Burma teak, and unlacquered brass meet along shadow-gap reveals engineered to weather into serene patina over decades.",
    portraitSrc: "/images/details/monolith-joinery.jpg",
    portraitAlt: "Smoked timber joinery and tactile limestone thresholds",
  },
  {
    roman: "IV.",
    title: "Turnkey Craft & Curation",
    prose:
      "Our studio personally selects quarry stone blocks, oversees artisan plaster slaking on site, and curates furniture, textiles, and silence until the keys rest in your hand.",
    portraitSrc: "/images/projects/chhatarpur-house-hero.jpg",
    portraitAlt: "Chiseled Dholpur stone dining room opening onto sunlit courtyard palms",
  },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PracticeSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = PRACTICE_STAGES[activeIndex];

  return (
    <section
      id="practice"
      aria-label="The Practice and Bespoke Craft"
      className="bg-[#F5F2EB] text-[#121110] py-32 md:py-44 px-6 sm:px-10 md:px-14 lg:px-20"
    >
      <div className="max-w-[1680px] mx-auto space-y-28 md:space-y-36">
        {/* Asymmetric Split: Tall Portrait Left (45%) + Interactive 4-Stage Journey Right (55%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
          {/* Left Portrait */}
          <div className="lg:col-span-5 relative aspect-[3/4] w-full overflow-hidden bg-[#E7E2D8]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.portraitSrc}
                initial={{ opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={activeStage.portraitSrc}
                  alt={activeStage.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right 4-Stage Interactive Narrative */}
          <div className="lg:col-span-7 space-y-12">
            <span className="font-whisper text-[#9C8265] block">THE PRACTICE</span>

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
                          isActive ? "text-[#9C8265]" : "text-[#6C665E]"
                        }`}
                      >
                        {stage.roman}
                      </span>
                      <span
                        className={`font-cinema text-3xl sm:text-4xl md:text-5xl transition-colors ${
                          isActive
                            ? "text-[#121110]"
                            : "text-[#6C665E]/65 group-hover:text-[#121110]"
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
                          transition={{ duration: 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <p className="font-literary text-base sm:text-lg text-[#6C665E] max-w-[52ch] pl-9 sm:pl-11 pb-2">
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

        {/* Three Quiet Authoritative Figures */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-16 border-t border-[var(--rule-dark)]">
          {STUDIO_CONFIG.metrics.map((metric) => (
            <div key={metric.label} className="space-y-2">
              <p className="font-cinema text-4xl sm:text-5xl text-[#121110]">
                {metric.value}
              </p>
              <p className="font-whisper text-[#6C665E]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
