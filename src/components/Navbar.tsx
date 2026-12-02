"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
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

  const isTransparent = !scrolled && !mobileOpen;

  const handleMobileNav = (action: () => void) => {
    setMobileOpen(false);
    setTimeout(action, 160);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[76px] transition-colors duration-500 ${
          isTransparent
            ? "bg-transparent text-[#F5F2EB]"
            : "bg-[#F5F2EB]/90 backdrop-blur-md text-[#121110] border-b border-[var(--rule-dark)]"
        }`}
      >
        <div className="max-w-[1680px] mx-auto h-full px-6 sm:px-10 md:px-14 lg:px-20 flex items-center justify-between gap-4">
          <ArchitecturalLink
            href="/"
            curtainLabel={STUDIO_CONFIG.name}
            className="text-[11px] sm:text-xs font-normal tracking-[0.24em] uppercase whitespace-nowrap transition-opacity hover:opacity-75"
          >
            {STUDIO_CONFIG.name}
          </ArchitecturalLink>

          {/* Strictly 3 Top-Level Links on Desktop */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-10 lg:gap-14"
          >
            <button
              type="button"
              onClick={() => navigateWithCurtain("/#works", "Selected Works")}
              className="font-whisper whitespace-nowrap cursor-pointer transition-colors hover:text-[#9C8265]"
            >
              SELECTED WORKS
            </button>

            <button
              type="button"
              onClick={() => navigateWithCurtain("/#practice", "The Practice")}
              className="font-whisper whitespace-nowrap cursor-pointer transition-colors hover:text-[#9C8265]"
            >
              THE PRACTICE
            </button>

            <button
              type="button"
              onClick={() => openCommission()}
              className={`font-whisper whitespace-nowrap cursor-pointer pb-0.5 border-b transition-colors ${
                isTransparent
                  ? "border-[#F5F2EB]/55 hover:border-[#9C8265] hover:text-[#F5F2EB]"
                  : "border-[#121110]/45 hover:border-[#9C8265] hover:text-[#9C8265]"
              }`}
            >
              ENQUIRE
            </button>
          </nav>

          {/* Mobile Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden font-whisper cursor-pointer"
          >
            MENU
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Obsidian Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.55, ease: MENU_EASE }}
            className="fixed inset-0 z-50 bg-[#0E0D0C] text-[#F5F2EB] flex flex-col justify-between px-6 py-6"
          >
            <div className="flex items-center justify-between h-[52px]">
              <span className="font-whisper">{STUDIO_CONFIG.name}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="p-2 -mr-2 text-[#F5F2EB] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.1} />
              </button>
            </div>

            <nav aria-label="Mobile studio links" className="space-y-9 my-auto">
              <button
                type="button"
                onClick={() =>
                  handleMobileNav(() => navigateWithCurtain("/#works", "Selected Works"))
                }
                className="w-full flex items-baseline justify-between border-b border-[var(--rule-light)] pb-5 text-left cursor-pointer"
              >
                <span className="font-cinema text-5xl text-[#F5F2EB]">Selected Works</span>
                <ArrowUpRight className="w-5 h-5 text-[#9C8265]" strokeWidth={1.1} />
              </button>

              <button
                type="button"
                onClick={() =>
                  handleMobileNav(() => navigateWithCurtain("/#practice", "The Practice"))
                }
                className="w-full flex items-baseline justify-between border-b border-[var(--rule-light)] pb-5 text-left cursor-pointer"
              >
                <span className="font-cinema text-5xl text-[#F5F2EB]">The Practice</span>
                <ArrowUpRight className="w-5 h-5 text-[#9C8265]" strokeWidth={1.1} />
              </button>

              <button
                type="button"
                onClick={() => handleMobileNav(() => openCommission())}
                className="w-full flex items-baseline justify-between border-b border-[var(--rule-light)] pb-5 text-left cursor-pointer"
              >
                <span className="font-cinema text-5xl italic text-[#F5F2EB]">Enquire</span>
                <ArrowUpRight className="w-5 h-5 text-[#9C8265]" strokeWidth={1.1} />
              </button>
            </nav>

            <div className="space-y-1.5 text-[#F5F2EB]/65">
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="text-xs text-[#F5F2EB] underline underline-offset-4 decoration-[#9C8265] block"
              >
                {STUDIO_CONFIG.email}
              </a>
              <p className="font-whisper text-[10px] text-[#F5F2EB]/50">{STUDIO_CONFIG.city}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
