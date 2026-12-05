"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface SplitTextRevealProps {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  immediate?: boolean;
  delayOffset?: number;
}

const LIQUID_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function SplitTextReveal({
  lines,
  as = "h2",
  className = "",
  immediate = false,
  delayOffset = 0,
}: SplitTextRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.065,
        delayChildren: shouldReduceMotion ? 0 : delayOffset,
      },
    },
  };

  const wordVariants = {
    hidden: shouldReduceMotion
      ? { y: "0%", rotateX: 0, opacity: 1 }
      : { y: "110%", rotateX: 12, opacity: 0 },
    visible: {
      y: "0%",
      rotateX: 0,
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0 : 1.1,
        ease: LIQUID_EASE,
      },
    },
  };

  const Component = motion[as];

  return (
    <Component
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, amount: 0.2 } })}
      style={{ perspective: "900px" }}
      className={className}
    >
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <span key={`${line}-${lineIdx}`} className="block overflow-hidden pb-[0.06em]">
            {words.map((word, wordIdx) => (
              <motion.span
                key={`${word}-${lineIdx}-${wordIdx}`}
                variants={wordVariants}
                className="inline-block mr-[0.24em] origin-bottom will-change-transform"
              >
                {word}
              </motion.span>
            ))}
          </span>
        );
      })}
    </Component>
  );
}
