"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from "motion/react";
import type { ArchitecturalWork } from "@/data/projects";
import { useSmoothScroll } from "@/components/SmoothScroll";

interface MorphRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface ActiveMorphState {
  kind: "to-project" | "to-gallery";
  slug: string;
  src: string;
  alt: string;
  from: MorphRect;
  to: MorphRect;
  phase: "holding" | "moving" | "settling";
}

interface SpatialMorphContextValue {
  morphToProject: (work: ArchitecturalWork, sourceEl: HTMLElement | null) => void;
  morphBackToGallery: (
    work: ArchitecturalWork,
    sourceEl: HTMLElement | null
  ) => void;
  navigateSmooth: (href: string) => void;
  activeMorphSlug: string | null;
}

const SpatialMorphContext = createContext<SpatialMorphContextValue>({
  morphToProject: () => {},
  morphBackToGallery: () => {},
  navigateSmooth: () => {},
  activeMorphSlug: null,
});

export function useSpatialMorph() {
  return useContext(SpatialMorphContext);
}

const LIQUID_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function SpatialMorphProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollToTop, scrollToTarget } = useSmoothScroll();

  const [morph, setMorph] = useState<ActiveMorphState | null>(null);
  const [contentFaded, setContentFaded] = useState(false);

  const pendingHashRef = useRef<string | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const morphRef = useRef<ActiveMorphState | null>(null);

  useEffect(() => {
    morphRef.current = morph;
  }, [morph]);

  const clearSafety = useCallback(() => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const scheduleSafetyClear = useCallback(
    (ms = 1750) => {
      clearSafety();
      safetyTimerRef.current = setTimeout(() => {
        setMorph(null);
        setContentFaded(false);
        pendingHashRef.current = null;
      }, ms);
    },
    [clearSafety]
  );

  useEffect(() => {
    return () => clearSafety();
  }, [clearSafety]);

  // Synchronize arrival on target route
  useEffect(() => {
    const currentMorph = morphRef.current;

    if (currentMorph?.kind === "to-project" && pathname === `/projects/${currentMorph.slug}`) {
      scrollToTop(true);
      const raf = requestAnimationFrame(() => {
        setContentFaded(false);
      });
      return () => cancelAnimationFrame(raf);
    }

    if (currentMorph?.kind === "to-gallery" && pathname === "/") {
      let attempts = 0;
      let timerId: ReturnType<typeof setTimeout>;

      const locateCard = () => {
        const targetEl = document.querySelector<HTMLElement>(
          `[data-project-frame="${currentMorph.slug}"]`
        );
        if (targetEl) {
          targetEl.scrollIntoView({ block: "center", behavior: "instant" });
          requestAnimationFrame(() => {
            const targetRect = targetEl.getBoundingClientRect();
            setMorph((prev) =>
              prev && prev.kind === "to-gallery"
                ? {
                    ...prev,
                    to: {
                      top: targetRect.top,
                      left: targetRect.left,
                      width: targetRect.width,
                      height: targetRect.height,
                    },
                    phase: "moving",
                  }
                : prev
            );
            setContentFaded(false);
          });
        } else if (attempts < 8) {
          attempts += 1;
          timerId = setTimeout(locateCard, 40);
        } else {
          setMorph((prev) => (prev ? { ...prev, phase: "settling" } : null));
          setContentFaded(false);
        }
      };

      const raf = requestAnimationFrame(locateCard);
      return () => {
        cancelAnimationFrame(raf);
        if (timerId) clearTimeout(timerId);
      };
    }

    if (!currentMorph && pendingHashRef.current && pathname === "/") {
      const hash = pendingHashRef.current;
      pendingHashRef.current = null;
      const timer = setTimeout(() => {
        setContentFaded(false);
        scrollToTarget(hash, false);
      }, 90);
      return () => clearTimeout(timer);
    }

    if (!currentMorph && contentFaded) {
      const raf = requestAnimationFrame(() => setContentFaded(false));
      return () => cancelAnimationFrame(raf);
    }
  }, [pathname, contentFaded, scrollToTarget, scrollToTop]);

  const morphToProject = useCallback(
    (work: ArchitecturalWork, sourceEl: HTMLElement | null) => {
      const targetHref = `/projects/${work.slug}`;
      if (pathname === targetHref) {
        scrollToTop(false);
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !sourceEl) {
        router.push(targetHref);
        return;
      }

      const rect = sourceEl.getBoundingClientRect();
      const targetHeight = Math.max(580, Math.round(window.innerHeight * 0.9));

      setContentFaded(true);
      setMorph({
        kind: "to-project",
        slug: work.slug,
        src: work.heroImage,
        alt: work.heroAlt,
        from: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        to: {
          top: 0,
          left: 0,
          width: window.innerWidth,
          height: targetHeight,
        },
        phase: "moving",
      });

      scheduleSafetyClear(1800);
      router.push(targetHref);
    },
    [pathname, router, scheduleSafetyClear, scrollToTop]
  );

  const morphBackToGallery = useCallback(
    (work: ArchitecturalWork, sourceEl: HTMLElement | null) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !sourceEl) {
        pendingHashRef.current = "#works";
        router.push("/");
        return;
      }

      const rect = sourceEl.getBoundingClientRect();
      setContentFaded(true);
      setMorph({
        kind: "to-gallery",
        slug: work.slug,
        src: work.heroImage,
        alt: work.heroAlt,
        from: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        to: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        phase: "holding",
      });

      scheduleSafetyClear(1900);
      router.push("/");
    },
    [router, scheduleSafetyClear]
  );

  const navigateSmooth = useCallback(
    (href: string) => {
      const [rawPath, hashPart] = href.split("#");
      const targetPath = rawPath === "" ? "/" : rawPath;
      const targetHash = hashPart ? `#${hashPart}` : null;

      if (targetPath === pathname) {
        if (targetHash) scrollToTarget(targetHash, false);
        else scrollToTop(false);
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(href);
        return;
      }

      setContentFaded(true);
      pendingHashRef.current = targetHash;
      scheduleSafetyClear(1200);
      setTimeout(() => {
        router.push(targetPath);
      }, 220);
    },
    [pathname, router, scheduleSafetyClear, scrollToTarget, scrollToTop]
  );

  const handleMorphComplete = () => {
    const current = morphRef.current;
    if (!current) return;

    if (current.phase === "moving") {
      if (current.kind === "to-project" && pathname !== `/projects/${current.slug}`) {
        return;
      }
      setMorph((prev) => (prev ? { ...prev, phase: "settling" } : null));
    } else if (current.phase === "settling") {
      clearSafety();
      setMorph(null);
      setContentFaded(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="monolith-shared-layout">
        <SpatialMorphContext.Provider
          value={{
            morphToProject,
            morphBackToGallery,
            navigateSmooth,
            activeMorphSlug: morph?.slug ?? null,
          }}
        >
          <motion.div
            animate={{ opacity: contentFaded ? 0 : 1 }}
            transition={{ duration: contentFaded ? 0.35 : 0.55, ease: LIQUID_EASE }}
          >
            {children}
          </motion.div>

          {/* Persistent Shared-Element Image Morph Overlay */}
          <AnimatePresence>
            {morph && (
              <motion.div
                key={`${morph.kind}-${morph.slug}`}
                aria-hidden="true"
                initial={{
                  top: morph.from.top,
                  left: morph.from.left,
                  width: morph.from.width,
                  height: morph.from.height,
                  opacity: 1,
                }}
                animate={{
                  top: morph.phase === "holding" ? morph.from.top : morph.to.top,
                  left: morph.phase === "holding" ? morph.from.left : morph.to.left,
                  width: morph.phase === "holding" ? morph.from.width : morph.to.width,
                  height: morph.phase === "holding" ? morph.from.height : morph.to.height,
                  opacity: morph.phase === "settling" ? 0 : 1,
                }}
                transition={
                  morph.phase === "settling"
                    ? { duration: 0.22, ease: "easeOut" }
                    : { duration: 0.95, ease: LIQUID_EASE }
                }
                onAnimationComplete={handleMorphComplete}
                className="fixed z-[90] overflow-hidden bg-[#121110] pointer-events-none will-change-[top,left,width,height,opacity]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={morph.src}
                  alt={morph.alt}
                  className="w-full h-full object-cover object-center"
                />
                {morph.kind === "to-project" && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#121110]/45 via-transparent to-[#121110]/70" />
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </SpatialMorphContext.Provider>
      </LayoutGroup>
    </MotionConfig>
  );
}
