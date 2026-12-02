"use client";

import React, { useRef } from "react";
import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { STUDIO_CONFIG } from "@/config/studio";
import { useSmoothScroll } from "@/components/SmoothScroll";

interface WordTokenProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function WordToken({ word, progress, range }: WordTokenProps) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function EditorialStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();

  const words = STUDIO_CONFIG.editorialStatement.split(" ");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "center 0.45"],
  });

  return (
    <section
      id="statement"
      ref={sectionRef}
      aria-label="Architectural Philosophy"
      className="bg-[#F5F2EB] text-[#121110] py-36 md:py-52 px-6 sm:px-10 md:px-14 lg:px-20"
    >
      <div className="max-w-5xl mx-auto text-center space-y-14">
        <p className="font-cinema text-[clamp(2.2rem,5vw,4.75rem)] leading-[1.08] tracking-[-0.025em] text-[#121110]">
          {shouldReduceMotion
            ? STUDIO_CONFIG.editorialStatement
            : words.map((word, idx) => {
                const start = (idx / words.length) * 0.78;
                const end = Math.min(1, start + 0.24);
                return (
                  <WordToken
                    key={`${word}-${idx}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
        </p>

        <div>
          <button
            type="button"
            onClick={() => scrollToTarget("#practice")}
            className="group inline-flex items-center gap-3 font-whisper text-[#121110] border-b border-[#121110]/30 pb-1.5 hover:text-[#9C8265] hover:border-[#9C8265] transition-colors cursor-pointer"
          >
            <span>EXPLORE THE PRACTICE</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.15}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
