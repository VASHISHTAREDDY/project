"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useAnimationFrame, useReducedMotion } from "motion/react";
import {
  COLLAGE_WORKS,
  LOWER_RIBBON_WORKS,
  SPOTLIGHT_SEQUENCE,
  UPPER_RIBBON_WORKS,
  type CollageFrame,
} from "@/data/collage";
import { STUDIO_CONFIG } from "@/config/studio";
import { useCommission } from "@/components/CommissionDrawer";
import { useSmoothScroll } from "@/components/SmoothScroll";

type CycleStage = "idle" | "expanding" | "holding" | "returning";

interface ViewportRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ActiveTarget {
  frame: CollageFrame;
  domKey: string;
}

const LIQUID_EASE = [0.19, 1, 0.22, 1] as const;

/** Continuous left-to-right marquee speeds (px/s) — dual exhibition conveyor rhythm */
const UPPER_SPEED_PX = 42;
const LOWER_SPEED_PX = 34;

/** Choreography timings matching the studio wordmark + collage spotlight flow */
const COLLAGE_INTRO_MS = 2350;
const EXPAND_DURATION_MS = 1400;
const HOLD_DURATION_MS = 2600;
const RETURN_DURATION_MS = 1250;
const BETWEEN_PAUSE_MS = 700;

export function CollageHero() {
  const prefersReducedMotion = useReducedMotion();
  const { isOpen: isCommissionOpen } = useCommission();
  const { scrollToTarget } = useSmoothScroll();

  const upperTrackRef = useRef<HTMLDivElement>(null);
  const lowerTrackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const upperXRef = useRef<number | null>(null);
  const lowerXRef = useRef<number | null>(null);
  const rateRef = useRef<number>(1);
  const isHoveringRibbonRef = useRef<boolean>(false);
  const timersRef = useRef<number[]>([]);
  const hasCycledRef = useRef<boolean>(false);

  const [introReady, setIntroReady] = useState(false);
  const [inTopViewport, setInTopViewport] = useState(true);
  const [sequenceStep, setSequenceStep] = useState(0);
  const [activeTarget, setActiveTarget] = useState<ActiveTarget | null>(null);
  const [stage, setStage] = useState<CycleStage>("idle");
  const [targetRect, setTargetRect] = useState<ViewportRect | null>(null);
  const [viewport, setViewport] = useState<{ w: number; h: number }>({ w: 1440, h: 900 });
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  // Keep viewport metrics fresh for responsive full-screen expansion target
  useEffect(() => {
    const syncViewport = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  // Release full-screen spotlight immediately if user scrolls down into portfolio sections
  useEffect(() => {
    const updateVisibility = () => {
      const scrolledDown = window.scrollY > window.innerHeight * 0.35;
      setInTopViewport(!scrolledDown);
      if (scrolledDown) {
        clearTimers();
        setStage("idle");
        setActiveTarget(null);
        setTargetRect(null);
      }
    };
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, [clearTimers]);

  const effectiveIntroReady = Boolean(prefersReducedMotion) || introReady;

  // Phase 1 -> Phase 2 gate: let LIME STUDIO appear huge -> shrink smoothly -> settle ribbons before auto spotlight starts
  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setTimeout(() => setIntroReady(true), COLLAGE_INTRO_MS);
    return () => window.clearTimeout(id);
  }, [prefersReducedMotion]);

  // Continuous seamless left-to-right GPU conveyor loop (airport / railway ticker continuity)
  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;

    const dt = Math.min(delta, 48) / 1000;
    const desiredRate = stage === "idle" && isHoveringRibbonRef.current ? 0.32 : 1.0;
    rateRef.current += (desiredRate - rateRef.current) * Math.min(1, dt * 5);

    const upperEl = upperTrackRef.current;
    if (upperEl) {
      const halfW = upperEl.scrollWidth / 2;
      if (halfW > 0) {
        if (upperXRef.current === null) {
          upperXRef.current = -halfW * 0.88;
        }
        upperXRef.current += UPPER_SPEED_PX * rateRef.current * dt;
        while (upperXRef.current >= 0) {
          upperXRef.current -= halfW;
        }
        upperEl.style.transform = `translate3d(${upperXRef.current.toFixed(2)}px, 0, 0)`;
      }
    }

    const lowerEl = lowerTrackRef.current;
    if (lowerEl) {
      const halfW = lowerEl.scrollWidth / 2;
      if (halfW > 0) {
        if (lowerXRef.current === null) {
          lowerXRef.current = -halfW * 0.42;
        }
        lowerXRef.current += LOWER_SPEED_PX * rateRef.current * dt;
        while (lowerXRef.current >= 0) {
          lowerXRef.current -= halfW;
        }
        lowerEl.style.transform = `translate3d(${lowerXRef.current.toFixed(2)}px, 0, 0)`;
      }
    }
  });

  // Find a currently onscreen card instance (`copy 0` or `copy 1`) safely inside left-to-mid viewport so return dock stays onscreen
  const findVisibleCardKey = useCallback((frame: CollageFrame): { domKey: string; rect: ViewportRect } | null => {
    const vw = window.innerWidth;
    for (const copyIdx of [0, 1]) {
      const domKey = `${frame.id}-${copyIdx}`;
      const el = cardRefs.current[domKey];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width > 20 && rect.left >= 16 && rect.right <= vw * 0.82) {
        return {
          domKey,
          rect: {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
          },
        };
      }
    }
    return null;
  }, []);

  // Run expand -> hold (2.6s) -> predictive zoom-back into continuously moving marquee -> advance next
  const launchSpotlight = useCallback(
    (frame: CollageFrame, domKey: string, initialRect: ViewportRect, advanceOnFinish: boolean) => {
      clearTimers();

      const bandSpeed = frame.ribbon === "upper" ? UPPER_SPEED_PX : LOWER_SPEED_PX;
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      setActiveTarget({ frame, domKey });
      setTargetRect(initialRect);
      setStage("expanding");

      const tHold = window.setTimeout(() => {
        setStage("holding");
      }, EXPAND_DURATION_MS);

      const tReturn = window.setTimeout(() => {
        const el = cardRefs.current[domKey];
        if (el) {
          const cur = el.getBoundingClientRect();
          const predictedDrift = bandSpeed * (RETURN_DURATION_MS / 1000);
          setTargetRect({
            left: cur.left + predictedDrift,
            top: cur.top,
            width: cur.width,
            height: cur.height,
          });
        }
        setStage("returning");
      }, EXPAND_DURATION_MS + HOLD_DURATION_MS);

      const tFinish = window.setTimeout(() => {
        setStage("idle");
        setActiveTarget(null);
        setTargetRect(null);
        if (advanceOnFinish) {
          setSequenceStep((prev) => (prev + 1) % SPOTLIGHT_SEQUENCE.length);
        }
      }, EXPAND_DURATION_MS + HOLD_DURATION_MS + RETURN_DURATION_MS + 40);

      timersRef.current.push(tHold, tReturn, tFinish);
    },
    [clearTimers]
  );

  // Automatic repeating spotlight scheduler
  useEffect(() => {
    if (!effectiveIntroReady || prefersReducedMotion || !inTopViewport || isCommissionOpen) {
      if (stage !== "idle") {
        const resetTimer = window.setTimeout(() => {
          clearTimers();
          setStage("idle");
          setActiveTarget(null);
          setTargetRect(null);
        }, 0);
        return () => window.clearTimeout(resetTimer);
      }
      return;
    }

    if (stage !== "idle") return;

    const waitMs = hasCycledRef.current ? BETWEEN_PAUSE_MS : 250;
    const startTimer = window.setTimeout(() => {
      hasCycledRef.current = true;

      // Walk SPOTLIGHT_SEQUENCE starting at sequenceStep until finding an onscreen card
      for (let offset = 0; offset < SPOTLIGHT_SEQUENCE.length; offset++) {
        const seqPos = (sequenceStep + offset) % SPOTLIGHT_SEQUENCE.length;
        const candidateFrame = COLLAGE_WORKS[SPOTLIGHT_SEQUENCE[seqPos]];
        if (!candidateFrame) continue;
        const found = findVisibleCardKey(candidateFrame);
        if (found) {
          if (offset > 0) {
            setSequenceStep(seqPos);
          }
          launchSpotlight(candidateFrame, found.domKey, found.rect, true);
          return;
        }
      }

      // Fallback if window resized wildly mid-tick: advance step cleanly next tick
      setSequenceStep((prev) => (prev + 1) % SPOTLIGHT_SEQUENCE.length);
    }, waitMs);

    return () => window.clearTimeout(startTimer);
  }, [
    effectiveIntroReady,
    prefersReducedMotion,
    inTopViewport,
    isCommissionOpen,
    stage,
    sequenceStep,
    findVisibleCardKey,
    launchSpotlight,
    clearTimers,
  ]);

  useEffect(() => clearTimers, [clearTimers]);

  const handleCardClick = (frame: CollageFrame, domKey: string) => {
    if (prefersReducedMotion || isCommissionOpen) return;
    const el = cardRefs.current[domKey];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const workIdx = COLLAGE_WORKS.findIndex((w) => w.id === frame.id);
    const seqIdx = SPOTLIGHT_SEQUENCE.indexOf(workIdx);
    if (seqIdx >= 0) setSequenceStep(seqIdx);

    launchSpotlight(
      frame,
      domKey,
      { left: rect.left, top: rect.top, width: rect.width, height: rect.height },
      true
    );
  };

  const handleDismissEarly = () => {
    if ((stage !== "holding" && stage !== "expanding") || !activeTarget) return;
    clearTimers();
    const el = cardRefs.current[activeTarget.domKey];
    const bandSpeed = activeTarget.frame.ribbon === "upper" ? UPPER_SPEED_PX : LOWER_SPEED_PX;
    if (el) {
      const cur = el.getBoundingClientRect();
      setTargetRect({
        left: cur.left + bandSpeed * (RETURN_DURATION_MS / 1000),
        top: cur.top,
        width: cur.width,
        height: cur.height,
      });
    }
    setStage("returning");
    const tDone = window.setTimeout(() => {
      setStage("idle");
      setActiveTarget(null);
      setTargetRect(null);
      setSequenceStep((prev) => (prev + 1) % SPOTLIGHT_SEQUENCE.length);
    }, RETURN_DURATION_MS + 40);
    timersRef.current.push(tDone);
  };

  const isSpotlightVisible = stage !== "idle" && activeTarget !== null && targetRect !== null && inTopViewport;

  const renderRibbonBand = (
    items: CollageFrame[],
    trackRef: React.RefObject<HTMLDivElement | null>,
    introDelay: number
  ) => (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: introDelay > 1 ? 18 : -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.15, delay: introDelay, ease: LIQUID_EASE }}
      onMouseEnter={() => {
        isHoveringRibbonRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveringRibbonRef.current = false;
      }}
      className="relative w-full h-[27svh] sm:h-[29svh] lg:h-[33svh] min-h-[175px] max-h-[300px] overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex w-max h-full items-stretch will-change-transform"
      >
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1}
            className="flex h-full shrink-0 items-stretch gap-3.5 sm:gap-4 lg:gap-5 pr-3.5 sm:pr-4 lg:pr-5 py-1"
          >
            {items.map((frame) => {
              const domKey = `${frame.id}-${copyIdx}`;
              const alignClass =
                frame.align === "start"
                  ? "self-start"
                  : frame.align === "end"
                    ? "self-end"
                    : "self-center";

              return (
                <button
                  key={domKey}
                  ref={(el) => {
                    cardRefs.current[domKey] = el;
                  }}
                  type="button"
                  tabIndex={copyIdx === 1 ? -1 : 0}
                  data-cursor-label="EXPAND"
                  onClick={() => handleCardClick(frame, domKey)}
                  onMouseEnter={() => setHoveredKey(domKey)}
                  onMouseLeave={() => setHoveredKey((cur) => (cur === domKey ? null : cur))}
                  aria-label={`Expand ${frame.title} by ${frame.architect}`}
                  style={{
                    height: `${frame.heightPct}%`,
                    aspectRatio: frame.aspectRatio,
                  }}
                  className={`group relative shrink-0 overflow-hidden bg-[#EAE7E1] cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#181715] ${alignClass}`}
                >
                  <Image
                    src={frame.src}
                    alt={`${frame.title} — ${frame.architect} (${frame.location})`}
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 42vw, 24vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <div
                    className={`pointer-events-none absolute inset-x-0 bottom-0 p-2.5 bg-gradient-to-t from-black/70 via-black/25 to-transparent text-left transition-opacity duration-300 ${
                      hoveredKey === domKey ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <p className="text-[9px] tracking-[0.18em] uppercase text-[#F4F1EA] truncate">
                      {frame.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </motion.div>
  );

  return (
    <section
      id="collage-hero"
      aria-label="Lime Studio Executed Architecture Collage"
      className="relative w-full h-[100svh] min-h-[640px] bg-white text-[#181715] pt-[74px] pb-7 flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Top 10 Executed Architectural Works gliding continuously left-to-right */}
      {renderRibbonBand(UPPER_RIBBON_WORKS, upperTrackRef, 0.95)}

      {/* Center Wordmark: enters monumental giant scale, contracts smoothly down to crisp gallery proportion */}
      <div className="relative z-20 flex flex-col items-center justify-center px-6 py-2 sm:py-3 text-center overflow-hidden">
        <motion.h1
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, scale: 2.25, letterSpacing: "0.22em" }
          }
          animate={{ opacity: 1, scale: 1, letterSpacing: "0.34em" }}
          transition={{
            opacity: { duration: 0.45, ease: "easeOut" },
            scale: { duration: 1.55, delay: 0.22, ease: LIQUID_EASE },
            letterSpacing: { duration: 1.55, delay: 0.22, ease: LIQUID_EASE },
          }}
          className="origin-center text-[17px] sm:text-[26px] lg:text-[32px] xl:text-[36px] font-medium uppercase text-[#141312] leading-none whitespace-nowrap will-change-transform"
        >
          {STUDIO_CONFIG.name}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 0.65, y: 0 }}
          transition={{ duration: 0.85, delay: 1.15, ease: LIQUID_EASE }}
          className="mt-2.5 text-[9px] sm:text-[10px] font-normal tracking-[0.26em] uppercase text-[#5C5750]"
        >
          Executed Architecture · 20 Spatial Works
        </motion.p>
      </div>

      {/* Bottom 10 Executed Architectural Works gliding continuously left-to-right */}
      {renderRibbonBand(LOWER_RIBBON_WORKS, lowerTrackRef, 1.12)}

      {/* Subtle Scroll Prompt anchored cleanly at bottom edge */}
      <motion.button
        type="button"
        onClick={() => scrollToTarget("#statement")}
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: stage === "idle" && effectiveIntroReady ? 0.55 : 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 text-[9px] tracking-[0.26em] uppercase text-[#5C5750] hover:text-[#181715] transition-colors cursor-pointer whitespace-nowrap"
      >
        SCROLL TO EXPLORE
      </motion.button>

      {/* Automatic Full-Screen Expand -> Hold (2.6s) -> Predictive Return to Moving Mosaic */}
      <AnimatePresence>
        {isSpotlightVisible && activeTarget && targetRect && (
          <div
            className="fixed inset-0 z-30 pointer-events-none"
            aria-live="polite"
            aria-label={`Fullscreen architectural plate: ${activeTarget.frame.title}`}
          >
            {/* Clean white scrim softening the peripheral canvas during full-screen view */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: stage === "returning" ? 0 : 0.96,
              }}
              transition={{
                duration: stage === "returning" ? (RETURN_DURATION_MS * 0.85) / 1000 : 0.85,
                ease: LIQUID_EASE,
              }}
              className="absolute inset-0 bg-white"
            />

            {/* Morphing architectural frame tracking from tile -> 100vw x 100vh -> predicted moving tile slot */}
            <motion.div
              onClick={handleDismissEarly}
              initial={{
                left: targetRect.left,
                top: targetRect.top,
                width: targetRect.width,
                height: targetRect.height,
              }}
              animate={
                stage === "returning"
                  ? {
                      left: targetRect.left,
                      top: targetRect.top,
                      width: targetRect.width,
                      height: targetRect.height,
                    }
                  : {
                      left: 0,
                      top: 0,
                      width: viewport.w,
                      height: viewport.h,
                    }
              }
              transition={{
                duration:
                  stage === "returning"
                    ? RETURN_DURATION_MS / 1000
                    : EXPAND_DURATION_MS / 1000,
                ease: LIQUID_EASE,
              }}
              className="fixed overflow-hidden bg-[#141312] pointer-events-auto cursor-zoom-out"
            >
              <motion.div
                initial={{ scale: 1 }}
                animate={{
                  scale: stage === "holding" ? 1.035 : 1,
                }}
                transition={{
                  duration: HOLD_DURATION_MS / 1000,
                  ease: "linear",
                }}
                className="relative w-full h-full will-change-transform"
              >
                <Image
                  src={activeTarget.frame.src}
                  alt={`${activeTarget.frame.title} by ${activeTarget.frame.architect}`}
                  fill
                  priority
                  unoptimized
                  sizes="100vw"
                  className="object-cover"
                />
              </motion.div>

              {/* Editorial caption visible during 2.6s full-screen resting hold */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: stage === "holding" ? 1 : 0,
                  y: stage === "holding" ? 0 : 8,
                }}
                transition={{ duration: 0.45, ease: LIQUID_EASE }}
                className="pointer-events-none absolute inset-x-0 bottom-0 px-6 sm:px-10 md:px-14 lg:px-20 pt-24 pb-7 bg-gradient-to-t from-black/70 via-black/25 to-transparent flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-[#F4F1EA]"
              >
                <div>
                  <p className="text-[10px] tracking-[0.26em] uppercase text-[#F4F1EA]/70">
                    {String(activeTarget.frame.id).padStart(2, "0")} / 20 ·{" "}
                    {activeTarget.frame.year} · {activeTarget.frame.location}
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-light tracking-[-0.01em] text-[#F4F1EA]">
                    {activeTarget.frame.title}
                  </h2>
                </div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#F4F1EA]/75">
                  {activeTarget.frame.architect} — {activeTarget.frame.material}
                </p>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
