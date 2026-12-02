"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { STUDIO_CONFIG } from "@/config/studio";

type PreloaderPhase = "counting" | "splitting" | "done";

const SESSION_KEY = "atelier_monolith_preloader_seen";
const SPLIT_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export function ArchitecturalPreloader() {
  const [phase, setPhase] = useState<PreloaderPhase>("counting");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem(SESSION_KEY) === "1";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadySeen || reducedMotion) {
      const id = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(id);
    }

    const durationMs = 1050;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        sessionStorage.setItem(SESSION_KEY, "1");
        setPhase("splitting");
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      <div
        aria-hidden="true"
        className={`no-print fixed inset-0 z-[110] overflow-hidden ${
          phase === "splitting" ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        {/* Top Sliding Basalt Door */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: phase === "splitting" ? "-100%" : "0%" }}
          transition={{ duration: 0.78, ease: SPLIT_EASE }}
          onAnimationComplete={() => {
            if (phase === "splitting") {
              setPhase("done");
            }
          }}
          className="absolute inset-x-0 top-0 h-1/2 bg-[#141312] border-b border-[#F3F0EA]/12 flex flex-col justify-end pb-8 px-6 sm:px-12"
        >
          <div className="max-w-[1600px] w-full mx-auto flex items-end justify-between text-[#F3F0EA]">
            <span className="text-[11px] tracking-[0.24em] uppercase">
              {STUDIO_CONFIG.name}
            </span>
            <span className="font-ledger text-[#F3F0EA]/60">
              {STUDIO_CONFIG.coordinates}
            </span>
          </div>
        </motion.div>

        {/* Bottom Sliding Basalt Door */}
        <motion.div
          initial={{ y: "0%" }}
          animate={{ y: phase === "splitting" ? "100%" : "0%" }}
          transition={{ duration: 0.78, ease: SPLIT_EASE }}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-[#141312] pt-8 px-6 sm:px-12"
        >
          <div className="max-w-[1600px] w-full mx-auto space-y-5">
            <div className="relative h-px w-full bg-[#F3F0EA]/14 overflow-hidden">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-[#7A6A53] transition-[width] duration-75"
              />
            </div>

            <div className="flex items-center justify-between text-[#F3F0EA]/65">
              <span className="font-meta text-[10px]">CALIBRATING SPATIAL MONOGRAPH</span>
              <span className="font-ledger text-xs text-[#F3F0EA]">
                {String(progress).padStart(2, "0")} / 100
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
