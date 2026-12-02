"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { STUDIO_CONFIG } from "@/config/studio";
import type { ProjectMonograph } from "@/data/projects";
import { ArchitecturalLink } from "@/components/PageCurtain";
import { useSmoothScroll } from "@/components/SmoothScroll";

interface HeroProps {
  featuredProject: ProjectMonograph;
}

function getSolarPhaseInfo(timeZone: string) {
  const now = new Date();
  const timeString = new Intl.DateTimeFormat("en-IN", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);

  const hourNum = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      hour12: false,
    }).format(now)
  );

  let phase = "ARCHITECTURAL DUSK";
  if (hourNum >= 6 && hourNum < 11) phase = "MORNING RAKING LIGHT";
  else if (hourNum >= 11 && hourNum < 16) phase = "ZENITHAL DAYLIGHT";
  else if (hourNum >= 16 && hourNum < 19) phase = "GOLDEN HOUR";

  return `${timeString} IST · ${phase}`;
}

export function Hero({ featuredProject }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();
  const [videoFailed, setVideoFailed] = useState(false);
  const [solarStamp, setSolarStamp] = useState<string>("09:00 IST · MORNING LIGHT");

  useEffect(() => {
    const update = () => setSolarStamp(getSolarPhaseInfo(STUDIO_CONFIG.timeZone));
    const rafId = requestAnimationFrame(update);
    const interval = setInterval(update, 30000);
    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(interval);
    };
  }, []);

  const showVideo = Boolean(featuredProject.ambientVideoUrl) && !videoFailed;

  return (
    <section
      aria-label="Featured architectural commission"
      className="relative w-full h-[100svh] min-h-[660px] overflow-hidden bg-[#141312] text-[#F3F0EA]"
    >
      {/* Slow 14-second optical push-in (1.0 -> 1.06) */}
      <motion.div
        initial={{ scale: 1 }}
        animate={shouldReduceMotion ? { scale: 1 } : { scale: 1.06 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                duration: 14,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse",
              }
        }
        className="absolute inset-0 will-change-transform"
      >
        {showVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={featuredProject.coverImage}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center"
          >
            <source src={featuredProject.ambientVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={featuredProject.coverImage}
            alt={featuredProject.coverAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
      </motion.div>

      {/* Architectural tonal scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#141312]/50 via-[#141312]/10 to-[#141312]/78"
      />

      {/* Foreground Composition */}
      <div className="relative z-10 h-full max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 flex flex-col justify-between pt-[104px] pb-16 sm:pb-16">
        {/* Top Live Solar Phase & Coordinate Stamp */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-[#F3F0EA]/75">
          <span className="font-ledger text-[10px] sm:text-[11px]">{STUDIO_CONFIG.coordinates}</span>
          <span className="font-ledger text-[10px] sm:text-[11px]">{solarStamp}</span>
        </div>

        {/* Bottom Monumental Serif Headline + Caption Hairline Strip */}
        <div className="space-y-6">
          <div className="space-y-3">
            <span className="font-meta text-[#F3F0EA]/75 block">
              {featuredProject.index} / EXHIBITION OPENING
            </span>
            <h1 className="font-editorial text-[clamp(3.15rem,7.2vw,7.5rem)] text-[#F3F0EA] max-w-5xl">
              Quiet Monumentality
            </h1>
          </div>

          <div className="border-t border-[#F3F0EA]/25 pt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <ArchitecturalLink
              href={`/projects/${featuredProject.slug}`}
              curtainLabel={featuredProject.title}
              data-cursor="VIEW MONOGRAPH"
              className="group inline-flex flex-col gap-1.5"
            >
              <span className="inline-flex items-center gap-2.5 font-meta text-[#F3F0EA] group-hover:text-[#E7E2D8] transition-colors">
                <span>
                  {featuredProject.title} · {featuredProject.city}
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#7A6A53] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.25}
                />
              </span>
              <span className="font-ledger text-[#F3F0EA]/65">
                {featuredProject.location} · {featuredProject.scaleSqFt} SQ.FT ·{" "}
                {featuredProject.year}
              </span>
            </ArchitecturalLink>

            <button
              type="button"
              onClick={() => scrollToTarget("#works")}
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-3 self-start sm:self-end text-[#F3F0EA]/85 hover:text-[#F3F0EA] transition-colors cursor-pointer"
            >
              <span className="font-meta">EXPLORE SELECTED WORKS</span>
              <ArrowDown
                className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={1.25}
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
