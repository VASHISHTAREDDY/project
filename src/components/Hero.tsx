"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { STUDIO_CONFIG } from "@/config/studio";
import type { ArchitecturalWork } from "@/data/projects";
import { SplitTextReveal } from "@/components/SplitTextReveal";
import { useSmoothScroll } from "@/components/SmoothScroll";

interface HeroProps {
  featuredWork: ArchitecturalWork;
}

export function Hero({ featuredWork }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollToTarget } = useSmoothScroll();
  const [videoFailed, setVideoFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const showVideo = Boolean(featuredWork.ambientVideoUrl) && !videoFailed;

  return (
    <section
      ref={heroRef}
      aria-label="Architectural Cinema Opening"
      className="relative w-full h-[100svh] min-h-[640px] overflow-hidden bg-[#121110] text-[#F4F1EA]"
    >
      {/* 18-second slow breathing scale (1.0 -> 1.06) + Scroll Parallax */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: parallaxY }}
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          initial={{ scale: 1 }}
          animate={shouldReduceMotion ? { scale: 1 } : { scale: 1.06 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 18,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "reverse",
                }
          }
          className="relative w-full h-full will-change-transform"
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
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#121110]/55 via-transparent to-[#121110]/75"
      />

      {/* Foreground Title & Scroll Line */}
      <div className="relative z-10 h-full max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 flex items-end justify-between pb-10 sm:pb-14 gap-8">
        <div className="space-y-4 max-w-5xl">
          <SplitTextReveal
            as="h1"
            immediate
            lines={["Architecture of", "Silence & Light"]}
            className="font-cinema text-[clamp(3.4rem,8.4vw,8.75rem)] text-[#F4F1EA]"
          />
          <p className="font-whisper text-[#F4F1EA]/75">{STUDIO_CONFIG.heroSubtitle}</p>
        </div>

        <button
          type="button"
          data-magnetic
          onClick={() => scrollToTarget("#statement")}
          aria-label="Scroll to statement"
          className="relative w-px h-12 bg-[#F4F1EA]/25 overflow-hidden shrink-0 cursor-pointer"
        >
          <motion.span
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { y: ["-100%", "100%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-6 bg-[#F4F1EA]"
          />
        </button>
      </div>
    </section>
  );
}
