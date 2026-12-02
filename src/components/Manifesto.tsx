"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { STUDIO_CONFIG } from "@/config/studio";
import { PlasterLightCanvas } from "@/components/PlasterLightCanvas";
import { useSmoothScroll } from "@/components/SmoothScroll";

const MANIFESTO_LINES = [
  "Architecture is the quiet choreography",
  "of raw stone, filtered daylight, and",
  "enduring proportion—crafted for",
  "permanence rather than spectacle.",
];

const REVEAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (inView) {
      const id = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(id);
    }
  }, [inView]);

  const showText = Boolean(shouldReduceMotion || inView || revealed);

  return (
    <section
      id="philosophy"
      aria-labelledby="manifesto-heading"
      className="relative overflow-hidden bg-[#F3F0EA] text-[#161514] py-32 md:py-44"
    >
      {/* Subtle 60fps GPU Daylight & Lime-Plaster Shader */}
      <PlasterLightCanvas variant="plaster" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-start">
          {/* Left 4 Columns */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <span className="font-meta text-[#625D55] block">01 / SPATIAL MANIFESTO</span>
              <span className="font-ledger text-[#7A6A53] block">
                {STUDIO_CONFIG.coordinates}
              </span>
            </div>

            <div className="hidden lg:flex items-center gap-4 pt-4">
              <span className="w-px h-36 bg-[var(--hairline)] block" aria-hidden="true" />
              <div className="space-y-1 text-[#625D55]">
                <span className="font-meta block">TACTILE STILLNESS</span>
                <span className="font-ledger block">SOLAR DATUM +0.00 M</span>
              </div>
            </div>
          </div>

          {/* Right 8 Columns: Line-by-Line Masked Serif Manifesto */}
          <div ref={containerRef} className="lg:col-span-8 space-y-12">
            <h2
              id="manifesto-heading"
              className="font-editorial text-3xl sm:text-4xl md:text-[2.75rem] lg:text-[3.15rem] leading-[1.08] text-[#161514]"
            >
              {MANIFESTO_LINES.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-1.5">
                  <motion.span
                    className="block"
                    initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: "105%", opacity: 0 }}
                    animate={showText ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                    transition={{
                      duration: 0.85,
                      delay: shouldReduceMotion ? 0 : index * 0.09,
                      ease: REVEAL_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>

            <div className="pt-8 border-t border-[var(--hairline)] grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
              <p className="md:col-span-7 font-prose text-base text-[#625D55]">
                Every commission begins with wind, monsoon path, and geological contour. We compose
                monolithic slaked plaster, hand-dressed basalt, Roman travertine, and seasoned
                Burma teak so rooms deepen with quiet dignity across decades.
              </p>

              <div className="md:col-span-5 md:pl-6 md:border-l md:border-[var(--hairline)] flex flex-col items-start gap-4">
                <span className="font-meta text-[#7A6A53]">PRACTICE METHODOLOGY</span>
                <button
                  type="button"
                  onClick={() => scrollToTarget("#atelier")}
                  className="group inline-flex items-center gap-3 font-meta text-[#161514] border-b border-[#161514]/35 pb-1 hover:text-[#7A6A53] hover:border-[#7A6A53] transition-colors cursor-pointer"
                >
                  <span>DISCOVER OUR METHODOLOGY</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.25}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
