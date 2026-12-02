"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useCommission } from "@/components/CommissionDrawer";
import { usePortfolioView } from "@/components/PortfolioViewContext";
import { usePageTransition } from "@/components/PageCurtain";
import { useSmoothScroll } from "@/components/SmoothScroll";

/**
 * Presentation keyboard shortcuts:
 * - `1`: Editorial Exhibition View (scrolls cleanly to #works if on home)
 * - `2`: Architectural Index Ledger View
 * - `c`: Toggle Private Commission Drawer
 */
export function KeyboardNavigator() {
  const pathname = usePathname();
  const { isOpen, openCommission, closeCommission } = useCommission();
  const { setViewMode } = usePortfolioView();
  const { navigateWithCurtain } = usePageTransition();
  const { scrollToTarget } = useSmoothScroll();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = e.key.toLowerCase();

      if (key === "c") {
        e.preventDefault();
        if (isOpen) {
          closeCommission();
        } else {
          openCommission();
        }
        return;
      }

      if (key === "1" || key === "2") {
        const nextMode = key === "1" ? "EDITORIAL" : "INDEX";
        setViewMode(nextMode);
        if (pathname === "/") {
          scrollToTarget("#works");
        } else {
          navigateWithCurtain("/#works", "SELECTED WORKS");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    closeCommission,
    isOpen,
    navigateWithCurtain,
    openCommission,
    pathname,
    scrollToTarget,
    setViewMode,
  ]);

  return null;
}
