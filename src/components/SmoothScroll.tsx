"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import { cancelFrame, frame } from "motion/react";

interface SmoothScrollContextValue {
  scrollToTop: (immediate?: boolean) => void;
  scrollToTarget: (target: string | number, immediate?: boolean) => void;
  setLocked: (locked: boolean) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTop: () => {},
  scrollToTarget: () => {},
  setLocked: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let frameUpdateCallback: ((data: { timestamp: number }) => void) | null = null;

    const teardown = () => {
      if (frameUpdateCallback) {
        cancelFrame(frameUpdateCallback);
        frameUpdateCallback = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const start = () => {
      teardown();
      const lenis = new Lenis({
        lerp: 0.055,
        duration: 1.6,
        smoothWheel: true,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.5,
      });

      lenisRef.current = lenis;

      frameUpdateCallback = (data: { timestamp: number }) => {
        lenis.raf(data.timestamp);
      };

      frame.update(frameUpdateCallback, true);
    };

    reducedMotionRef.current = mediaQuery.matches;
    if (!mediaQuery.matches) {
      start();
    }

    const handleChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) teardown();
      else start();
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
      teardown();
    };
  }, []);

  const scrollToTop = useCallback((immediate = false) => {
    if (lenisRef.current && !reducedMotionRef.current) {
      lenisRef.current.scrollTo(0, { immediate });
    } else {
      window.scrollTo({ top: 0, behavior: immediate ? "auto" : "smooth" });
    }
  }, []);

  const scrollToTarget = useCallback((target: string | number, immediate = false) => {
    if (lenisRef.current && !reducedMotionRef.current) {
      lenisRef.current.scrollTo(target, {
        immediate,
        offset: typeof target === "string" ? -76 : 0,
      });
    } else if (typeof target === "string") {
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
      }
    } else {
      window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
    }
  }, []);

  const setLocked = useCallback((locked: boolean) => {
    if (lenisRef.current) {
      if (locked) lenisRef.current.stop();
      else lenisRef.current.start();
    }
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, scrollToTarget, setLocked }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
