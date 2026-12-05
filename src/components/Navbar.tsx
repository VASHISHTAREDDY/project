"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { STUDIO_CONFIG } from "@/config/studio";
import { useSpatialMorph } from "@/components/SpatialMorph";
import { useCommission } from "@/components/CommissionDrawer";
import { useSmoothScroll } from "@/components/SmoothScroll";

const LIQUID_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

export function Navbar() {
  const pathname = usePathname();
  const { navigateSmooth } = useSpatialMorph();
  const { openCommission } = useCommission();
  const { setLocked } = useSmoothScroll();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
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

  const isHome = pathname === "/";
  const isTransparent = !isHome && !scrolled && !mobileOpen;

  const handleMobileAction = (cb: () => void) => {
    setMobileOpen(false);
    setTimeout(cb, 160);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[72px] transition-colors duration-500 ${
          isTransparent
            ? "bg-transparent text-[#F4F1EA]"
            : isHome && !scrolled && !mobileOpen
              ? "bg-white/92 backdrop-blur-md text-[#181715] border-b border-black/[0.06]"
              : "bg-[#F4F1EA]/92 backdrop-blur-md text-[#181715] border-b border-[var(--hairline)]"
        }`}
      >
        <div className="max-w-[1680px] mx-auto h-full px-6 sm:px-10 md:px-14 lg:px-20 flex items-center justify-between gap-4">
          <button
            type="button"
            data-magnetic
            onClick={() => navigateSmooth("/")}
            className="text-[11px] sm:text-xs font-normal tracking-[0.22em] uppercase whitespace-nowrap cursor-pointer transition-opacity hover:opacity-75"
          >
            {STUDIO_CONFIG.name}
          </button>

          {/* Strictly 3 Top-Level Links */}
          <nav
            aria-label="Primary studio navigation"
            className="hidden md:flex items-center gap-10 lg:gap-14"
          >
            <button
              type="button"
              data-magnetic
              onClick={() => navigateSmooth("/#works")}
              className="font-whisper whitespace-nowrap cursor-pointer transition-colors hover:text-[#8A7254]"
            >
              SELECTED WORKS
            </button>

            <button
              type="button"
              data-magnetic
              onClick={() => navigateSmooth("/#practice")}
              className="font-whisper whitespace-nowrap cursor-pointer transition-colors hover:text-[#8A7254]"
            >
              THE PRACTICE
            </button>

            <button
              type="button"
              data-magnetic
              onClick={() => openCommission()}
              className={`font-whisper whitespace-nowrap cursor-pointer pb-0.5 border-b transition-colors ${
                isTransparent
                  ? "border-[#F4F1EA]/55 hover:border-[#8A7254]"
                  : "border-[#181715]/40 hover:border-[#8A7254] hover:text-[#8A7254]"
              }`}
            >
              ENQUIRE
            </button>
          </nav>

          {/* Mobile Menu Trigger */}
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

      {/* Mobile Full-Screen Basalt Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile studio menu"
            initial={{ y: "-100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.75, ease: LIQUID_EASE }}
            className="fixed inset-0 z-50 bg-[#121110] text-[#F4F1EA] flex flex-col justify-between px-6 py-6"
          >
            <div className="flex items-center justify-between h-[52px]">
              <span className="font-whisper">{STUDIO_CONFIG.name}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="p-2 -mr-2 text-[#F4F1EA] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.1} />
              </button>
            </div>

            <nav aria-label="Mobile links" className="space-y-9 my-auto">
              <button
                type="button"
                onClick={() => handleMobileAction(() => navigateSmooth("/#works"))}
                className="w-full flex items-baseline justify-between border-b border-[var(--hairline-light)] pb-5 text-left cursor-pointer"
              >
                <span className="font-cinema text-5xl text-[#F4F1EA]">Selected Works</span>
                <ArrowUpRight className="w-5 h-5 text-[#8A7254]" strokeWidth={1.1} />
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(() => navigateSmooth("/#practice"))}
                className="w-full flex items-baseline justify-between border-b border-[var(--hairline-light)] pb-5 text-left cursor-pointer"
              >
                <span className="font-cinema text-5xl text-[#F4F1EA]">The Practice</span>
                <ArrowUpRight className="w-5 h-5 text-[#8A7254]" strokeWidth={1.1} />
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(() => openCommission())}
                className="w-full flex items-baseline justify-between border-b border-[var(--hairline-light)] pb-5 text-left cursor-pointer"
              >
                <span className="font-cinema text-5xl italic text-[#F4F1EA]">Enquire</span>
                <ArrowUpRight className="w-5 h-5 text-[#8A7254]" strokeWidth={1.1} />
              </button>
            </nav>

            <div className="space-y-1.5 text-[#F4F1EA]/65">
              <a
                href={`mailto:${STUDIO_CONFIG.email}`}
                className="text-xs text-[#F4F1EA] underline underline-offset-4 decoration-[#8A7254] block"
              >
                {STUDIO_CONFIG.email}
              </a>
              <p className="font-whisper text-[10px] text-[#F4F1EA]/50">{STUDIO_CONFIG.city}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
