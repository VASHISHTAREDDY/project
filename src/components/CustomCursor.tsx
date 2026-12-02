"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string>("");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 460, damping: 36, mass: 0.35 });
  const springY = useSpring(rawY, { stiffness: 460, damping: 36, mass: 0.35 });

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      setEnabled(finePointerQuery.matches && !reducedMotionQuery.matches);
    };

    const rafId = requestAnimationFrame(updateAvailability);

    finePointerQuery.addEventListener("change", updateAvailability);
    reducedMotionQuery.addEventListener("change", updateAvailability);

    return () => {
      cancelAnimationFrame(rafId);
      finePointerQuery.removeEventListener("change", updateAvailability);
      reducedMotionQuery.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerMove = (e: PointerEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest<HTMLElement>("[data-cursor]");
      setCursorLabel(cursorZone?.dataset.cursor ?? "");
    };

    const handlePointerLeave = () => {
      setVisible(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled || !visible) return null;

  const isExpanded = cursorLabel.length > 0;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      className="no-print pointer-events-none fixed top-0 left-0 z-[95] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: isExpanded ? 88 : 10,
          height: isExpanded ? 88 : 10,
          backgroundColor: isExpanded
            ? "rgba(243, 240, 234, 0.90)"
            : "rgba(122, 106, 83, 0.9)",
          borderWidth: isExpanded ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ borderRadius: "9999px" }}
        className="!rounded-full flex items-center justify-center border-[#161514]/25 backdrop-blur-sm overflow-hidden"
      >
        {isExpanded && (
          <span className="font-sans text-[8px] font-medium uppercase leading-tight text-center tracking-[0.11em] text-[#161514] px-2.5 max-w-[80px] select-none">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
