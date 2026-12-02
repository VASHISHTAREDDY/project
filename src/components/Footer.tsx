"use client";

import React from "react";
import { STUDIO_CONFIG } from "@/config/studio";
import { useCommission } from "@/components/CommissionDrawer";
import { ArchitecturalLink } from "@/components/PageCurtain";

export function Footer() {
  const { openCommission } = useCommission();

  return (
    <footer className="bg-[#0E0D0C] text-[#F5F2EB]">
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 md:px-14 lg:px-20 pt-28 md:pt-36 pb-14 space-y-24">
        {/* Oversized Interactive Commission Trigger */}
        <div>
          <button
            type="button"
            onClick={() => openCommission()}
            className="group relative inline-block text-left cursor-pointer"
          >
            <span className="font-cinema text-[clamp(3rem,7.2vw,7.5rem)] text-[#F5F2EB] block pb-3">
              Begin a Private Commission
            </span>
            <span
              aria-hidden="true"
              className="block h-px w-full bg-[#9C8265] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />
          </button>
        </div>

        {/* Quiet Colophon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pt-14 border-t border-[var(--rule-light)]">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-whisper text-[#F5F2EB] block">
              {STUDIO_CONFIG.name}
            </span>
            <p className="font-literary text-sm text-[#F5F2EB]/60 max-w-xs">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2">
            <span className="font-whisper text-[#F5F2EB]/45 block">ATELIER</span>
            <p className="text-sm text-[#F5F2EB]/80">{STUDIO_CONFIG.address}</p>
            <p className="font-whisper text-[10px] text-[#9C8265]">{STUDIO_CONFIG.city}</p>
          </div>

          <div className="lg:col-span-3 space-y-2">
            <span className="font-whisper text-[#F5F2EB]/45 block">ENQUIRIES</span>
            <a
              href={`mailto:${STUDIO_CONFIG.email}`}
              className="text-sm text-[#F5F2EB]/85 hover:text-[#9C8265] transition-colors block"
            >
              {STUDIO_CONFIG.email}
            </a>
            <p className="text-xs text-[#F5F2EB]/55">{STUDIO_CONFIG.phone}</p>
          </div>

          <div className="lg:col-span-2 space-y-2">
            <span className="font-whisper text-[#F5F2EB]/45 block">INDEX</span>
            <ul className="space-y-1.5 text-sm">
              <li>
                <ArchitecturalLink
                  href="/#works"
                  curtainLabel="Selected Works"
                  className="text-[#F5F2EB]/75 hover:text-[#9C8265] transition-colors"
                >
                  Selected Works
                </ArchitecturalLink>
              </li>
              <li>
                <ArchitecturalLink
                  href="/#practice"
                  curtainLabel="The Practice"
                  className="text-[#F5F2EB]/75 hover:text-[#9C8265] transition-colors"
                >
                  The Practice
                </ArchitecturalLink>
              </li>
              {STUDIO_CONFIG.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#F5F2EB]/55 hover:text-[#F5F2EB] transition-colors"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[#F5F2EB]/40 font-whisper text-[10px]">
          <span>
            © {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.name}
          </span>
          <span>ALL SPATIAL RIGHTS RESERVED</span>
        </div>
      </div>
    </footer>
  );
}
