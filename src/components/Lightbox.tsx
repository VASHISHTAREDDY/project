"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useSmoothScroll } from "@/components/SmoothScroll";

export interface LightboxSlide {
  src: string;
  alt: string;
  note: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Lightbox({
  slides,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  const { setLocked } = useSmoothScroll();
  const touchStartX = useRef<number | null>(null);
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + slides.length) % slides.length);
  }, [activeIndex, slides.length, onSelectIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % slides.length);
  }, [activeIndex, slides.length, onSelectIndex]);

  useEffect(() => {
    setLocked(isOpen);
    return () => setLocked(false);
  }, [isOpen, setLocked]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev, isOpen, onClose]);

  const activeSlide = activeIndex !== null ? slides[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && activeSlide && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen architectural gallery"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || slides.length <= 1) return;
            const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) >= 48) {
              if (delta > 0) goPrev();
              else goNext();
            }
          }}
          className="fixed inset-0 z-50 bg-[#0E0D0C] text-[#F5F2EB] flex flex-col justify-between select-none"
        >
          {/* Minimal Close Trigger */}
          <div className="h-[76px] px-6 sm:px-12 flex items-center justify-between">
            <span className="font-whisper text-[#F5F2EB]/60">
              {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="p-2 -mr-2 text-[#F5F2EB]/75 hover:text-[#F5F2EB] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.1} />
            </button>
          </div>

          {/* Image Stage */}
          <div className="relative flex-1 flex items-center justify-center px-6 sm:px-20 py-4 overflow-hidden">
            {slides.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="hidden sm:flex absolute left-6 z-20 p-3 text-[#F5F2EB]/55 hover:text-[#F5F2EB] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.1} />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.src + activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="relative w-full h-full max-w-6xl max-h-[76vh]"
              >
                <Image
                  src={activeSlide.src}
                  alt={activeSlide.alt}
                  fill
                  priority
                  sizes="92vw"
                  className="object-contain object-center"
                />
              </motion.div>
            </AnimatePresence>

            {slides.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="hidden sm:flex absolute right-6 z-20 p-3 text-[#F5F2EB]/55 hover:text-[#F5F2EB] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" strokeWidth={1.1} />
              </button>
            )}
          </div>

          {/* Single-Line Architectural Note */}
          <div className="px-6 sm:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-literary text-sm sm:text-base text-[#F5F2EB]/80 max-w-3xl">
              {activeSlide.note}
            </p>

            {slides.length > 1 && (
              <div className="flex sm:hidden items-center gap-6 self-end">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photograph"
                  className="p-2 text-[#F5F2EB]/75 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.1} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photograph"
                  className="p-2 text-[#F5F2EB]/75 cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.1} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
