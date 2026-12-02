"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { STUDIO_CONFIG } from "@/config/studio";
import type { ArchitecturalWork } from "@/data/projects";
import { useSmoothScroll } from "@/components/SmoothScroll";

interface HeroProps {
  featuredWork: ArchitecturalWork;
}

export function Hero({ featuredWork }: HeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();
  const [videoFailed, setVideoFailed] = useState(false);

  const showVideo = Boolean(featuredWork.ambientVideoUrl) && !videoFailed;

  return (
    <section
      aria-label="Studio Cinema Opening"
      className="relative w-full h-[100svh] min-h-[640px] overflow-hidden bg-[#0E0D0C] text-[#F5F2EB]"
    >
      {/* Slow 16-second optical camera push-in (1.0 -> 1.07) */}
      <motion.div
        initial={{ scale: 1 }}
        animate={shouldReduceMotion ? { scale: 1 } : { scale: 1.07 }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                duration: 16,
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
            poster={featuredWork.heroImage}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center"
          >
            <source src={featuredWork.ambientVideoUrl} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={featuredWork.heroImage}
            alt={featuredWork.heroAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        )}
      </motion.div>

      {/* Top & bottom cinema vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E0D0C]/60 via-transparent to-[#0E0D0C]/75"
      />

      {/* Monumental Serif Title Bottom-Left & Animated Hairline Bottom-Right */}
      <div className="relative z-10 h-full max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 flex items-end justify-between pb-10 sm:pb-14 gap-8">
        <div className="space-y-4 max-w-5xl">
          <h1 className="font-cinema text-[clamp(3.5rem,8.4vw,9rem)] text-[#F5F2EB]">
            {STUDIO_CONFIG.tagline}
          </h1>
          <p className="font-whisper text-[#F5F2EB]/75">
            {STUDIO_CONFIG.heroSubtitle}
          </p>
        </div>

        {/* 1px 48px Vertical Hairline Scroll Cue */}
        <button
          type="button"
          onClick={() => scrollToTarget("#statement")}
          aria-label="Scroll to editorial statement"
          className="relative w-px h-12 bg-[#F5F2EB]/25 overflow-hidden shrink-0 cursor-pointer hover:bg-[#9C8265]/45 transition-colors"
        >
          <motion.span
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { y: ["-100%", "100%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-6 bg-[#F5F2EB]"
          />
        </button>
      </div>
    </section>
  );
}
