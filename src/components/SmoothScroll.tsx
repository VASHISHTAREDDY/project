"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";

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
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const teardownLenis = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };

    const startLenis = () => {
      teardownLenis();
      const lenis = new Lenis({
        lerp: 0.075,
        duration: 1.4,
        smoothWheel: true,
        wheelMultiplier: 0.9,
        touchMultiplier: 1.1,
      });

      lenisRef.current = lenis;

      const raf = (time: number) => {
        lenis.raf(time);
        rafRef.current = requestAnimationFrame(raf);
      };

      rafRef.current = requestAnimationFrame(raf);
    };

    reducedMotionRef.current = mediaQuery.matches;
    if (!mediaQuery.matches) {
      startLenis();
    }

    const handleChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) {
        teardownLenis();
      } else {
        startLenis();
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
      teardownLenis();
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
        offset: typeof target === "string" ? -72 : 0,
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
      if (locked) {
        lenisRef.current.stop();
      } else {
        lenisRef.current.start();
      }
    }
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, scrollToTarget, setLocked }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
