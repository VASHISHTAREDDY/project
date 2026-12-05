"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

const CURSOR_SPRING = { stiffness: 150, damping: 22, mass: 0.4 };
const MAGNETIC_RADIUS = 32;

export function LiquidCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const [isMagnetic, setIsMagnetic] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const smoothX = useSpring(rawX, CURSOR_SPRING);
  const smoothY = useSpring(rawY, CURSOR_SPRING);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setEnabled(finePointer.matches && !reduced.matches);
    };

    const raf = requestAnimationFrame(update);
    finePointer.addEventListener("change", update);
    reduced.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(raf);
      finePointer.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      let targetX = e.clientX;
      let targetY = e.clientY;
      let magneticFound = false;

      const el = e.target as HTMLElement | null;
      const cursorZone = el?.closest<HTMLElement>("[data-cursor]");
      const label = cursorZone?.dataset.cursor ?? "";
      setCursorLabel(label);

      // Magnetic pull within a 32px radius of interactive buttons/links
      const magneticCandidates = document.querySelectorAll<HTMLElement>(
        "header a, header button, footer button, [data-magnetic]"
      );
      for (const candidate of magneticCandidates) {
        const rect = candidate.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) continue;

        const nearestX = Math.max(rect.left, Math.min(e.clientX, rect.right));
        const nearestY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
        const dist = Math.hypot(e.clientX - nearestX, e.clientY - nearestY);

        if (dist <= MAGNETIC_RADIUS) {
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          targetX = e.clientX + (centerX - e.clientX) * 0.34;
          targetY = e.clientY + (centerY - e.clientY) * 0.34;
          magneticFound = true;
          break;
        }
      }

      setIsMagnetic(magneticFound);
      rawX.set(targetX);
      rawY.set(targetY);
      setVisible(true);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) return null;

  const isExpanded = cursorLabel.length > 0;
  const size = isExpanded ? 84 : isMagnetic ? 28 : 12;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-0 left-0 z-[95] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: size,
          height: size,
          backgroundColor: isExpanded
            ? "rgba(244, 241, 234, 0.28)"
            : isMagnetic
            ? "rgba(138, 114, 84, 0.18)"
            : "rgba(138, 114, 84, 0.92)",
          borderWidth: isExpanded || isMagnetic ? 1 : 0,
        }}
        transition={{ duration: 0.32, ease: [0.19, 1, 0.22, 1] }}
        className="cursor-circle flex items-center justify-center border-[#181715]/25 backdrop-blur-md overflow-hidden"
      >
        {isExpanded && (
          <span className="font-whisper text-[9px] tracking-[0.16em] text-[#181715] select-none">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
