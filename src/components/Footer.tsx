"use client";

import React from "react";
import { STUDIO_CONFIG } from "@/config/studio";
import { useCommission } from "@/components/CommissionDrawer";
import { useSpatialMorph } from "@/components/SpatialMorph";

export function Footer() {
  const { openCommission } = useCommission();
  const { navigateSmooth } = useSpatialMorph();

  return (
    <footer className="bg-[#121110] text-[#F4F1EA]">
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 pt-28 md:pt-36 pb-14 space-y-24">
        <div>
          <button
            type="button"
            data-magnetic
            onClick={() => openCommission()}
            className="group relative inline-block text-left cursor-pointer"
          >
            <span className="font-cinema text-[clamp(2.85rem,7.2vw,7.5rem)] text-[#F4F1EA] block pb-3">
              Begin a Private Commission
            </span>
            <span
              aria-hidden="true"
              className="block h-px w-full bg-[#8A7254] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]"
            />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pt-14 border-t border-[var(--hairline-light)]">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-whisper text-[#F4F1EA] block">{STUDIO_CONFIG.name}</span>
            <p className="font-literary text-sm text-[#F4F1EA]/60 max-w-xs">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2">
            <span className="font-whisper text-[#F4F1EA]/45 block">ATELIER</span>
            <p className="text-sm text-[#F4F1EA]/80">{STUDIO_CONFIG.address}</p>
            <p className="font-whisper text-[10px] text-[#8A7254]">{STUDIO_CONFIG.city}</p>
          </div>

          <div className="lg:col-span-3 space-y-2">
            <span className="font-whisper text-[#F4F1EA]/45 block">ENQUIRIES</span>
            <a
              href={`mailto:${STUDIO_CONFIG.email}`}
              className="text-sm text-[#F4F1EA]/85 hover:text-[#8A7254] transition-colors block"
            >
              {STUDIO_CONFIG.email}
            </a>
            <p className="text-xs text-[#F4F1EA]/55">{STUDIO_CONFIG.phone}</p>
          </div>

          <div className="lg:col-span-2 space-y-2">
            <span className="font-whisper text-[#F4F1EA]/45 block">INDEX</span>
            <ul className="space-y-1.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => navigateSmooth("/#works")}
                  className="text-[#F4F1EA]/75 hover:text-[#8A7254] transition-colors cursor-pointer"
                >
                  Selected Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateSmooth("/#practice")}
                  className="text-[#F4F1EA]/75 hover:text-[#8A7254] transition-colors cursor-pointer"
                >
                  The Practice
                </button>
              </li>
              {STUDIO_CONFIG.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F4F1EA]/55 hover:text-[#F4F1EA] transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[#F4F1EA]/40 font-whisper text-[10px]">
          <span>
            © {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.name}
          </span>
          <span>ALL SPATIAL RIGHTS RESERVED</span>
        </div>
      </div>
    </footer>
  );
}
