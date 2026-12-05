"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { SplitTextReveal } from "@/components/SplitTextReveal";
import { useSmoothScroll } from "@/components/SmoothScroll";

export function EditorialStatement() {
  const { scrollToTarget } = useSmoothScroll();

  return (
    <section
      id="statement"
      aria-label="Architectural Philosophy"
      className="bg-[#F4F1EA] text-[#181715] py-36 md:py-48 px-6 sm:px-10 md:px-14 lg:px-20"
    >
      <div className="max-w-5xl mx-auto text-center space-y-14">
        <SplitTextReveal
          as="h2"
          lines={[
            "We design monolithic spaces shaped",
            "by climate, raw stone, and the",
            "quiet passage of daylight—built",
            "to endure for generations.",
          ]}
          className="font-cinema text-[clamp(2.1rem,4.7vw,4.5rem)] leading-[1.08] tracking-[-0.025em] text-[#181715]"
        />

        <div>
          <button
            type="button"
            data-magnetic
            onClick={() => scrollToTarget("#practice")}
            className="group inline-flex items-center gap-3 font-whisper text-[#181715] border-b border-[#181715]/30 pb-1.5 hover:text-[#8A7254] hover:border-[#8A7254] transition-colors cursor-pointer"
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
