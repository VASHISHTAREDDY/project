"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_CONFIG } from "@/config/studio";
import { PROJECTS } from "@/data/projects";
import { useCommission } from "@/components/CommissionDrawer";
import { ArchitecturalLink } from "@/components/PageCurtain";

export function Footer() {
  const { openCommission } = useCommission();
  const firstProject = PROJECTS[0];

  return (
    <footer className="no-print bg-[#141312] text-[#F3F0EA] border-t border-[var(--hairline-light)]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 pt-24 md:pt-32 pb-14">
        {/* Oversized Interactive Commission Trigger */}
        <div className="pb-20 border-b border-[var(--hairline-light)] space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-meta text-[#F3F0EA]/55">06 / PRIVATE INQUIRIES</span>
            <span className="font-ledger text-[#7A6A53]">
              {STUDIO_CONFIG.annualCommissionCap.toUpperCase()}
            </span>
          </div>

          <button
            type="button"
            onClick={() => openCommission()}
            data-cursor="DRAG"
            className="group w-full flex items-end justify-between gap-6 text-left cursor-pointer"
          >
            <span className="font-editorial text-5xl sm:text-7xl lg:text-[6.25rem] text-[#F3F0EA] group-hover:text-[#E7E2D8] transition-colors">
              Begin a Conversation
            </span>
            <span className="w-12 h-12 sm:w-16 sm:h-16 border border-[#F3F0EA]/25 group-hover:bg-[#F3F0EA] group-hover:text-[#141312] flex items-center justify-center shrink-0 transition-colors duration-300">
              <ArrowUpRight
                className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.25}
              />
            </span>
          </button>
        </div>

        {/* Colophon Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-16 border-b border-[var(--hairline-light)]">
          <div className="lg:col-span-4 space-y-3">
            <span className="text-xs tracking-[0.22em] uppercase block text-[#F3F0EA]">
              {STUDIO_CONFIG.name}
            </span>
            <p className="font-prose text-sm leading-relaxed text-[#F3F0EA]/65 max-w-sm">
              {STUDIO_CONFIG.editorialSubtitle}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <span className="font-meta text-[#F3F0EA]/45 block">STUDIO PRACTICE</span>
            <p className="text-sm text-[#F3F0EA]/85 leading-relaxed">{STUDIO_CONFIG.address}</p>
            <p className="font-ledger text-[#7A6A53]">{STUDIO_CONFIG.coordinates}</p>
          </div>

          <div className="lg:col-span-3 space-y-2.5">
            <span className="font-meta text-[#F3F0EA]/45 block">DIRECT DESK</span>
            <a
              href={`mailto:${STUDIO_CONFIG.email}`}
              className="text-sm text-[#F3F0EA]/90 hover:text-[#E7E2D8] underline underline-offset-4 decoration-[#7A6A53] block"
            >
              {STUDIO_CONFIG.email}
            </a>
            <p className="font-ledger text-[#F3F0EA]/65">{STUDIO_CONFIG.phone}</p>
            <p className="font-meta text-[#F3F0EA]/45 pt-1">
              COMMISSIONS FROM {STUDIO_CONFIG.minimumCommission}
            </p>
          </div>

          <div className="lg:col-span-2 space-y-2.5">
            <span className="font-meta text-[#F3F0EA]/45 block">NAVIGATION</span>
            <ul className="space-y-2">
              <li>
                <ArchitecturalLink
                  href="/#works"
                  curtainLabel="SELECTED WORKS"
                  className="text-sm text-[#F3F0EA]/80 hover:text-[#F3F0EA] transition-colors"
                >
                  Selected Works
                </ArchitecturalLink>
              </li>
              <li>
                <ArchitecturalLink
                  href="/#atelier"
                  curtainLabel="ATELIER METHODOLOGY"
                  className="text-sm text-[#F3F0EA]/80 hover:text-[#F3F0EA] transition-colors"
                >
                  Atelier Process
                </ArchitecturalLink>
              </li>
              <li>
                <ArchitecturalLink
                  href={`/projects/${firstProject.slug}`}
                  curtainLabel={firstProject.title}
                  className="text-sm text-[#F3F0EA]/80 hover:text-[#F3F0EA] transition-colors"
                >
                  Featured Monograph
                </ArchitecturalLink>
              </li>
              {STUDIO_CONFIG.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-[#F3F0EA]/60 hover:text-[#F3F0EA] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" strokeWidth={1.25} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[#F3F0EA]/45">
          <span className="font-ledger">
            © {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.name}. ALL SPATIAL RIGHTS RESERVED.
          </span>
          <span className="font-ledger">
            SHORTCUTS: [1] GALLERY · [2] LEDGER · [C] COMMISSION
          </span>
        </div>
      </div>
    </footer>
  );
}
