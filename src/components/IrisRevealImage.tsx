"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

interface IrisRevealImageProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  immediate?: boolean;
}

const LIQUID_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

/**
 * Scroll-linked iris clip-path reveal paired with simultaneous inner image counter-zoom
 * (scale 1.18 -> 1.0) so architectural plates settle smoothly into focus.
 */
export function IrisRevealImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  imgClassName = "",
  immediate = false,
}: IrisRevealImageProps) {
  const shouldReduceMotion = useReducedMotion();

  const maskInitial = shouldReduceMotion
    ? { clipPath: "inset(0% 0% 0% 0%)" }
    : { clipPath: "inset(12% 0% 12% 0%)" };

  const maskTarget = { clipPath: "inset(0% 0% 0% 0%)" };

  const scaleInitial = shouldReduceMotion ? { scale: 1 } : { scale: 1.18 };
  const scaleTarget = { scale: 1 };

  const animProp = immediate
    ? { animate: maskTarget }
    : { whileInView: maskTarget, viewport: { once: true, amount: 0.15 } };

  const scaleAnimProp = immediate
    ? { animate: scaleTarget }
    : { whileInView: scaleTarget, viewport: { once: true, amount: 0.15 } };

  return (
    <motion.div
      initial={maskInitial}
      {...animProp}
      transition={{ duration: shouldReduceMotion ? 0 : 1.2, ease: LIQUID_EASE }}
      className={`relative w-full h-full overflow-hidden bg-[#EAE5DC] will-change-[clip-path] ${className}`}
    >
      <motion.div
        initial={scaleInitial}
        {...scaleAnimProp}
        transition={{ duration: shouldReduceMotion ? 0 : 1.2, ease: LIQUID_EASE }}
        className="relative w-full h-full will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover object-center ${imgClassName}`}
        />
      </motion.div>
    </motion.div>
  );
}
