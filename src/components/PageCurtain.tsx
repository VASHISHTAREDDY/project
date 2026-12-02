"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import Link, { LinkProps } from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { STUDIO_CONFIG } from "@/config/studio";
import { useSmoothScroll } from "@/components/SmoothScroll";

type CurtainPhase = "idle" | "covering" | "revealing";

interface PageTransitionContextValue {
  navigateWithCurtain: (href: string, label?: string) => void;
  isTransitioning: boolean;
}

const PageTransitionContext = createContext<PageTransitionContextValue>({
  navigateWithCurtain: () => {},
  isTransitioning: false,
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export function PageCurtainProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { scrollToTop, scrollToTarget } = useSmoothScroll();

  const [phase, setPhase] = useState<CurtainPhase>("idle");
  const [label, setLabel] = useState<string>(STUDIO_CONFIG.shortName);
  const pendingHrefRef = useRef<{ path: string; hash: string | null } | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const parseHref = (href: string) => {
    const [rawPath, hashPart] = href.split("#");
    const path = rawPath === "" ? "/" : rawPath;
    return { path, hash: hashPart ? `#${hashPart}` : null };
  };

  const revealPage = useCallback(() => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    const pendingHash = pendingHrefRef.current?.hash;
    pendingHrefRef.current = null;

    scrollToTop(true);
    setPhase("revealing");

    if (pendingHash) {
      setTimeout(() => {
        scrollToTarget(pendingHash, false);
      }, 320);
    }
  }, [scrollToTarget, scrollToTop]);

  useEffect(() => {
    if (phase === "covering" && pendingHrefRef.current) {
      if (pathname === pendingHrefRef.current.path) {
        const timer = setTimeout(() => {
          revealPage();
        }, 60);
        return () => clearTimeout(timer);
      }
    }
  }, [pathname, phase, revealPage]);

  useEffect(() => {
    return () => {
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
      }
    };
  }, []);

  const navigateWithCurtain = useCallback(
    (href: string, customLabel?: string) => {
      const { path, hash } = parseHref(href);

      if (path === pathname) {
        if (hash) {
          scrollToTarget(hash, false);
        } else {
          scrollToTop(false);
        }
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(href);
        return;
      }

      if (phase !== "idle") return;

      setLabel(customLabel || STUDIO_CONFIG.shortName);
      pendingHrefRef.current = { path, hash };
      setPhase("covering");

      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
      }
      safetyTimerRef.current = setTimeout(() => {
        revealPage();
      }, 1500);
    },
    [pathname, phase, revealPage, router, scrollToTarget, scrollToTop]
  );

  const handleCurtainAnimationComplete = () => {
    if (phase === "covering" && pendingHrefRef.current) {
      const destination = pendingHrefRef.current.hash
        ? `${pendingHrefRef.current.path}${pendingHrefRef.current.hash}`
        : pendingHrefRef.current.path;
      router.push(destination);
    } else if (phase === "revealing") {
      setPhase("idle");
    }
  };

  return (
    <PageTransitionContext.Provider
      value={{
        navigateWithCurtain,
        isTransitioning: phase !== "idle",
      }}
    >
      {children}

      <AnimatePresence>
        {phase !== "idle" && (
          <motion.div
            key="architectural-page-curtain"
            aria-hidden="true"
            initial={{ y: "100%" }}
            animate={{ y: phase === "covering" ? "0%" : "-100%" }}
            transition={{ duration: phase === "covering" ? 0.52 : 0.58, ease: CURTAIN_EASE }}
            onAnimationComplete={handleCurtainAnimationComplete}
            className="no-print fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#141312] text-[#F3F0EA] border-t border-b border-[#F3F0EA]/12 pointer-events-auto"
          >
            <div className="flex flex-col items-center gap-4 px-6 text-center">
              <span className="font-meta text-[#F3F0EA]/55 tracking-[0.26em]">
                {STUDIO_CONFIG.name}
              </span>
              <span className="block w-16 h-px bg-[#7A6A53]" />
              <span className="font-editorial text-2xl md:text-3xl italic text-[#F3F0EA]">
                {label}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  );
}

interface ArchitecturalLinkProps
  extends Omit<LinkProps, "href">,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | "href"> {
  href: string;
  children: React.ReactNode;
  className?: string;
  curtainLabel?: string;
  ariaLabel?: string;
}

export function ArchitecturalLink({
  href,
  children,
  className,
  curtainLabel,
  onClick,
  ariaLabel,
  ...rest
}: ArchitecturalLinkProps) {
  const { navigateWithCurtain } = usePageTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }

    if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return;
    }

    e.preventDefault();
    navigateWithCurtain(href, curtainLabel);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={className}
      aria-label={ariaLabel}
      {...rest}
    >
      {children}
    </Link>
  );
}
