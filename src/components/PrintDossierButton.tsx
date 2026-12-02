"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintDossierButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2.5 px-4 py-2 border border-[var(--hairline)] text-[#161514] hover:border-[#7A6A53] hover:text-[#7A6A53] transition-colors cursor-pointer"
    >
      <Printer className="w-3.5 h-3.5" strokeWidth={1.25} />
      <span className="font-meta text-[10px]">EXPORT CLIENT DOSSIER (PDF)</span>
    </button>
  );
}
