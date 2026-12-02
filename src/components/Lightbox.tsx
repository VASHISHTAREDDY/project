"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useSmoothScroll } from "@/components/SmoothScroll";

export interface LightboxImageItem {
  src: string;
  alt: string;
  caption: string;
}

interface LightboxProps {
  images: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

const LIGHTBOX_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Lightbox({
  images,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxProps) {
  const { setLocked } = useSmoothScroll();
  const touchStartXRef = useRef<number | null>(null);
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onSelectIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onSelectIndex((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onSelectIndex]);

  useEffect(() => {
    setLocked(isOpen);
    return () => setLocked(false);
  }, [isOpen, setLocked]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev, isOpen, onClose]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(delta) >= 48) {
      if (delta > 0) goPrev();
      else goNext();
    }
  };

  const activeImage = activeIndex !== null ? images[activeIndex] : null;
  const formattedIndex =
    activeIndex !== null ? String(activeIndex + 1).padStart(2, "0") : "01";
  const formattedTotal = String(images.length).padStart(2, "0");

  return (
    <AnimatePresence>
      {isOpen && activeImage && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen architectural plate viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: LIGHTBOX_EASE }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="no-print fixed inset-0 z-50 bg-[#141312] text-[#F3F0EA] flex flex-col justify-between select-none"
        >
          {/* Minimal Top Bar */}
          <div className="h-[76px] px-6 sm:px-10 md:px-14 flex items-center justify-between border-b border-[#F3F0EA]/12">
            <span className="font-ledger text-[#F3F0EA]/80">
              {formattedIndex} / {formattedTotal}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="p-2 -mr-2 text-[#F3F0EA]/75 hover:text-[#F3F0EA] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={1.25} />
            </button>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex-1 flex items-center justify-center px-6 sm:px-16 md:px-24 py-6 overflow-hidden">
            {images.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous plate"
                className="hidden sm:flex absolute left-4 md:left-8 z-20 p-3 text-[#F3F0EA]/55 hover:text-[#F3F0EA] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.25} />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage.src + activeIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: LIGHTBOX_EASE }}
                className="relative w-full h-full max-w-6xl max-h-[76vh]"
              >
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  priority
                  sizes="92vw"
                  className="object-contain object-center"
                />
              </motion.div>
            </AnimatePresence>

            {images.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next plate"
                className="hidden sm:flex absolute right-4 md:right-8 z-20 p-3 text-[#F3F0EA]/55 hover:text-[#F3F0EA] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-5 h-5" strokeWidth={1.25} />
              </button>
            )}
          </div>

          {/* Minimal Bottom Commentary & Mobile Controls */}
          <div className="px-6 sm:px-10 md:px-14 py-6 border-t border-[#F3F0EA]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-prose text-sm sm:text-base text-[#F3F0EA]/85 max-w-3xl">
              {activeImage.caption}
            </p>

            {images.length > 1 && (
              <div className="flex sm:hidden items-center gap-6 self-end">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous plate"
                  className="p-2 text-[#F3F0EA]/75 hover:text-[#F3F0EA] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={1.25} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next plate"
                  className="p-2 text-[#F3F0EA]/75 hover:text-[#F3F0EA] cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={1.25} />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
