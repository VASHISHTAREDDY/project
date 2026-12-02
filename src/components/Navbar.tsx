"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { STUDIO_CONFIG } from "@/config/studio";
import { ArchitecturalLink, usePageTransition } from "@/components/PageCurtain";
import { useCommission } from "@/components/CommissionDrawer";
import { useSmoothScroll } from "@/components/SmoothScroll";

const MENU_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export function Navbar() {
  const pathname = usePathname();
  const { navigateWithCurtain } = usePageTransition();
  const { openCommission } = useCommission();
  const { setLocked } = useSmoothScroll();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const isHome = pathname === "/";

  useEffect(() => {
    const updateScrollState = () => {
      setScrolled(window.scrollY > 80);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, [pathname]);

  useEffect(() => {
    setLocked(mobileOpen);
    return () => setLocked(false);
  }, [mobileOpen, setLocked]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);

  const isTransparentOverHero = isHome && !scrolled && !mobileOpen;

  const handleMobileNav = (action: () => void) => {
    setMobileOpen(false);
    setTimeout(action, 160);
  };

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-40 h-[76px] transition-colors duration-500 border-b ${
          isTransparentOverHero
            ? "bg-transparent text-[#F3F0EA] border-[#F3F0EA]/20"
            : "bg-[#F3F0EA]/92 backdrop-blur-md text-[#161514] border-[var(--hairline)]"
        }`}
      >
        <div className="max-w-[1600px] mx-auto h-full px-6 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between gap-4">
          <ArchitecturalLink
            href="/"
            curtainLabel={STUDIO_CONFIG.shortName}
            className="text-[11px] sm:text-xs font-normal tracking-[0.22em] uppercase whitespace-nowrap transition-opacity hover:opacity-75"
          >
            {STUDIO_CONFIG.name}
          </ArchitecturalLink>

          {/* Strictly 3 Top-Level Links on Desktop */}
          <nav
            aria-label="Primary studio navigation"
            className="hidden md:flex items-center gap-10 lg:gap-12"
          >
            <button
              type="button"
              onClick={() => navigateWithCurtain("/#works", "SELECTED WORKS")}
              className="text-[11px] tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer transition-colors hover:text-[#7A6A53]"
            >
              WORKS
            </button>

            <button
              type="button"
              onClick={() => navigateWithCurtain("/#atelier", "ATELIER METHODOLOGY")}
              className="text-[11px] tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer transition-colors hover:text-[#7A6A53]"
            >
              ATELIER
            </button>

            <button
              type="button"
              onClick={() => openCommission()}
              className={`text-[11px] tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer pb-0.5 border-b transition-colors ${
                isTransparentOverHero
                  ? "border-[#F3F0EA]/55 hover:border-[#F3F0EA]"
                  : "border-[#161514]/40 hover:border-[#7A6A53] hover:text-[#7A6A53]"
              }`}
            >
              COMMISSION
            </button>
          </nav>

          {/* Mobile Trigger (<768px) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden font-meta text-[11px] tracking-[0.18em] cursor-pointer"
          >
            MENU
          </button>
        </div>

        {/* Live 1px Bronze Scroll-Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: "left" }}
          className="absolute bottom-[-1px] left-0 right-0 h-[1.5px] bg-[#7A6A53] pointer-events-none"
        />
      </header>

      {/* Mobile Full-Screen #141312 Basalt Editorial Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile studio menu"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: MENU_EASE }}
            className="no-print fixed inset-0 z-50 bg-[#141312] text-[#F3F0EA] flex flex-col justify-between px-6 py-6"
          >
            <div className="flex items-center justify-between h-[52px] border-b border-[#F3F0EA]/15 pb-4">
              <span className="text-[11px] tracking-[0.22em] uppercase">
                {STUDIO_CONFIG.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="p-2 -mr-2 text-[#F3F0EA] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.25} />
              </button>
            </div>

            <nav aria-label="Mobile studio links" className="space-y-8 my-auto">
              <button
                type="button"
                onClick={() =>
                  handleMobileNav(() => navigateWithCurtain("/#works", "SELECTED WORKS"))
                }
                className="group w-full flex items-baseline justify-between border-b border-[#F3F0EA]/12 pb-5 text-left cursor-pointer"
              >
                <span className="font-editorial text-4xl sm:text-5xl text-[#F3F0EA]">
                  Selected Works
                </span>
                <span className="font-ledger text-[#7A6A53]">01</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleMobileNav(() => navigateWithCurtain("/#atelier", "ATELIER METHODOLOGY"))
                }
                className="group w-full flex items-baseline justify-between border-b border-[#F3F0EA]/12 pb-5 text-left cursor-pointer"
              >
                <span className="font-editorial text-4xl sm:text-5xl text-[#F3F0EA]">
                  Atelier Process
                </span>
                <span className="font-ledger text-[#7A6A53]">02</span>
              </button>

              <button
                type="button"
                onClick={() => handleMobileNav(() => openCommission())}
                className="group w-full flex items-baseline justify-between border-b border-[#F3F0EA]/12 pb-5 text-left cursor-pointer"
              >
                <span className="font-editorial text-4xl sm:text-5xl italic text-[#F3F0EA]">
                  Private Commission
                </span>
                <ArrowUpRight className="w-5 h-5 text-[#7A6A53]" strokeWidth={1.25} />
              </button>
            </nav>

            <div className="pt-6 border-t border-[#F3F0EA]/15 space-y-2 text-[#F3F0EA]/65">
              <p className="font-ledger text-[10px]">{STUDIO_CONFIG.coordinates}</p>
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="text-xs text-[#F3F0EA] underline underline-offset-4 decoration-[#7A6A53] block"
              >
                {STUDIO_CONFIG.email}
              </a>
              <p className="text-[11px]">{STUDIO_CONFIG.city}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
