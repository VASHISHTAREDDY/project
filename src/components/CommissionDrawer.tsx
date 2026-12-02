"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Copy, X } from "lucide-react";
import { STUDIO_CONFIG } from "@/config/studio";
import { useSmoothScroll } from "@/components/SmoothScroll";

export type CommissionTypology =
  | "Private Residence"
  | "Luxury Villa / Estate"
  | "Boutique Hospitality"
  | "Commercial Flagship";

export type InvestmentTier = "₹1 Cr – ₹3 Cr" | "₹3 Cr – ₹7 Cr" | "₹7 Cr+";

const TYPOLOGIES: CommissionTypology[] = [
  "Private Residence",
  "Luxury Villa / Estate",
  "Boutique Hospitality",
  "Commercial Flagship",
];

const INVESTMENT_TIERS: InvestmentTier[] = [
  "₹1 Cr – ₹3 Cr",
  "₹3 Cr – ₹7 Cr",
  "₹7 Cr+",
];

interface CommissionContextValue {
  isOpen: boolean;
  openCommission: (typology?: CommissionTypology) => void;
  closeCommission: () => void;
}

const CommissionContext = createContext<CommissionContextValue>({
  isOpen: false,
  openCommission: () => {},
  closeCommission: () => {},
});

export function useCommission() {
  return useContext(CommissionContext);
}

interface CommissionFormState {
  clientName: string;
  contactEmail: string;
  typology: CommissionTypology;
  siteLocation: string;
  builtUpArea: string;
  investmentTier: InvestmentTier;
  briefNotes: string;
}

const INITIAL_FORM_STATE: CommissionFormState = {
  clientName: "",
  contactEmail: "",
  typology: "Private Residence",
  siteLocation: "",
  builtUpArea: "",
  investmentTier: "₹3 Cr – ₹7 Cr",
  briefNotes: "",
};

const DRAWER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CommissionProvider({ children }: { children: React.ReactNode }) {
  const { setLocked } = useSmoothScroll();
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [dossierRef, setDossierRef] = useState("REF-2026-842");
  const [form, setForm] = useState<CommissionFormState>(INITIAL_FORM_STATE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const openCommission = useCallback((typology?: CommissionTypology) => {
    if (typology) {
      setForm((prev) => ({ ...prev, typology }));
    }
    setSubmitted(false);
    setCopiedSummary(false);
    setErrorMessage(null);
    setIsOpen(true);
  }, []);

  const closeCommission = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    setLocked(isOpen);
    return () => setLocked(false);
  }, [isOpen, setLocked]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCommission();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCommission]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.clientName.trim() || !form.contactEmail.trim() || !form.siteLocation.trim()) {
      setErrorMessage("Please provide your name, contact email/phone, and site city.");
      return;
    }
    setErrorMessage(null);
    const seed =
      form.clientName.trim().length * 53 +
      form.siteLocation.trim().length * 29 +
      form.typology.length * 17;
    const stamp = String(100 + (seed % 899));
    setDossierRef(`REF-${STUDIO_CONFIG.copyrightYear}-${stamp}`);
    setSubmitted(true);
  };

  const handleCopySummary = async () => {
    const summaryText = [
      `${STUDIO_CONFIG.name} — ARCHITECTURAL COMMISSION BRIEF`,
      `Reference: ${dossierRef}`,
      `Client: ${form.clientName}`,
      `Contact: ${form.contactEmail}`,
      `Typology: ${form.typology}`,
      `Site Location: ${form.siteLocation}`,
      `Approx. Area: ${form.builtUpArea || "To be surveyed"}`,
      `Budget Tier: ${form.investmentTier}`,
      `Brief & Timeline: ${form.briefNotes || "Initial consultation requested"}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM_STATE);
    setSubmitted(false);
    setCopiedSummary(false);
    setErrorMessage(null);
  };

  return (
    <CommissionContext.Provider value={{ isOpen, openCommission, closeCommission }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            className="no-print fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Private Commission Inquiry"
          >
            {/* Dimmed Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: DRAWER_EASE }}
              onClick={closeCommission}
              className="fixed inset-0 bg-[#141312]/50 backdrop-blur-[2px]"
            />

            {/* Travertine Slide-Over Drawer (560px max width) */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: DRAWER_EASE }}
              data-lenis-prevent
              className="relative z-10 w-full max-w-[560px] h-full overflow-y-auto bg-[#E7E2D8] text-[#161514] border-l border-[var(--hairline)] flex flex-col justify-between"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between px-7 sm:px-10 h-[76px] border-b border-[var(--hairline)] sticky top-0 bg-[#E7E2D8]/95 backdrop-blur-sm z-10">
                  <div className="flex items-center gap-3">
                    <span className="font-ledger text-[#7A6A53]">04</span>
                    <span className="font-meta text-[#625D55]">PRIVATE COMMISSION</span>
                  </div>
                  <button
                    type="button"
                    onClick={closeCommission}
                    aria-label="Close commission drawer"
                    className="p-2 -mr-2 text-[#161514] hover:text-[#7A6A53] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.25} />
                  </button>
                </div>

                {/* Drawer Body */}
                <div className="px-7 sm:px-10 py-10 md:py-12">
                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-9" noValidate>
                      <div className="space-y-3">
                        <h2 className="font-editorial text-4xl sm:text-[2.75rem] text-[#161514]">
                          Initiate a Spatial Dialogue
                        </h2>
                        <p className="font-prose text-sm sm:text-base text-[#625D55]">
                          We accept four select residential, hospitality, and cultural commissions
                          annually starting at {STUDIO_CONFIG.minimumCommission}.
                        </p>
                      </div>

                      {/* Client Name & Contact */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                        <div>
                          <label htmlFor="commission-name" className="block font-meta text-[#625D55] mb-2">
                            CLIENT NAME *
                          </label>
                          <input
                            id="commission-name"
                            type="text"
                            required
                            placeholder="Aarav Mehta"
                            value={form.clientName}
                            onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                            className="w-full bg-transparent border-b border-[#161514]/25 focus:border-[#161514] py-2.5 text-sm text-[#161514] placeholder:text-[#625D55]/55 outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label htmlFor="commission-email" className="block font-meta text-[#625D55] mb-2">
                            EMAIL / PHONE *
                          </label>
                          <input
                            id="commission-email"
                            type="text"
                            required
                            placeholder="name@domain.com"
                            value={form.contactEmail}
                            onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                            className="w-full bg-transparent border-b border-[#161514]/25 focus:border-[#161514] py-2.5 text-sm text-[#161514] placeholder:text-[#625D55]/55 outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {/* Project Typology */}
                      <div>
                        <span className="block font-meta text-[#625D55] mb-3">
                          PROJECT TYPOLOGY
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {TYPOLOGIES.map((item) => {
                            const active = form.typology === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                onClick={() => setForm({ ...form, typology: item })}
                                className={`text-left px-3.5 py-3 text-xs tracking-wide border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#161514] text-[#F3F0EA] border-[#161514]"
                                    : "bg-transparent text-[#161514] border-[#161514]/20 hover:border-[#7A6A53]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Site City & Approximate Area */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                        <div>
                          <label htmlFor="commission-location" className="block font-meta text-[#625D55] mb-2">
                            SITE CITY *
                          </label>
                          <input
                            id="commission-location"
                            type="text"
                            required
                            placeholder="Jubilee Hills, Hyderabad"
                            value={form.siteLocation}
                            onChange={(e) => setForm({ ...form, siteLocation: e.target.value })}
                            className="w-full bg-transparent border-b border-[#161514]/25 focus:border-[#161514] py-2.5 text-sm text-[#161514] placeholder:text-[#625D55]/55 outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label htmlFor="commission-area" className="block font-meta text-[#625D55] mb-2">
                            APPROX. AREA (SQ.FT)
                          </label>
                          <input
                            id="commission-area"
                            type="text"
                            placeholder="14,500 SQ.FT"
                            value={form.builtUpArea}
                            onChange={(e) => setForm({ ...form, builtUpArea: e.target.value })}
                            className="w-full bg-transparent border-b border-[#161514]/25 focus:border-[#161514] py-2.5 text-sm text-[#161514] placeholder:text-[#625D55]/55 outline-none transition-colors font-mono"
                          />
                        </div>
                      </div>

                      {/* Estimated Budget Tier */}
                      <div>
                        <span className="block font-meta text-[#625D55] mb-3">
                          ESTIMATED PROJECT BUDGET
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {INVESTMENT_TIERS.map((tier) => {
                            const active = form.investmentTier === tier;
                            return (
                              <button
                                key={tier}
                                type="button"
                                onClick={() => setForm({ ...form, investmentTier: tier })}
                                className={`px-3 py-3 text-center text-xs font-mono border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#161514] text-[#F3F0EA] border-[#161514]"
                                    : "bg-transparent text-[#161514] border-[#161514]/20 hover:border-[#7A6A53]"
                                }`}
                              >
                                {tier}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Architectural Brief & Timeline */}
                      <div>
                        <label htmlFor="commission-brief" className="block font-meta text-[#625D55] mb-2">
                          ARCHITECTURAL BRIEF &amp; TIMELINE
                        </label>
                        <textarea
                          id="commission-brief"
                          rows={3}
                          placeholder="Share site orientation, target timeline, program scope, or material sensibilities..."
                          value={form.briefNotes}
                          onChange={(e) => setForm({ ...form, briefNotes: e.target.value })}
                          className="w-full bg-transparent border-b border-[#161514]/25 focus:border-[#161514] py-2.5 text-sm text-[#161514] placeholder:text-[#625D55]/55 outline-none transition-colors resize-none"
                        />
                      </div>

                      {errorMessage && (
                        <p className="text-xs text-[#8A3B2E] border-l-2 border-[#8A3B2E] pl-3 py-1">
                          {errorMessage}
                        </p>
                      )}

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full flex items-center justify-between px-6 py-4 bg-[#141312] text-[#F3F0EA] hover:bg-[#7A6A53] transition-colors cursor-pointer"
                        >
                          <span className="font-meta tracking-[0.18em]">SUBMIT PRIVATE BRIEF</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={1.25} />
                        </button>
                      </div>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: DRAWER_EASE }}
                      className="space-y-8 py-2"
                    >
                      <div className="space-y-3 border-b border-[var(--hairline)] pb-8">
                        <span className="font-ledger text-[#7A6A53] block">
                          DOSSIER REGISTERED · {dossierRef}
                        </span>
                        <h3 className="font-editorial text-4xl text-[#161514]">
                          Thank you, {form.clientName}.
                        </h3>
                        <p className="font-prose text-sm sm:text-base text-[#625D55]">
                          Your architectural dossier for{" "}
                          <span className="text-[#161514]">{form.siteLocation}</span> ({form.typology}
                          ) is logged. A Principal Architect will review site coordinates and write
                          within 48 hours to arrange a private studio meeting.
                        </p>
                      </div>

                      {/* One-Click Copy Brief Summary for Email / WhatsApp Sharing */}
                      <div className="space-y-3 border-b border-[var(--hairline)] pb-8">
                        <span className="font-meta text-[#625D55] block">
                          SHARE BRIEF DIRECTLY
                        </span>
                        <button
                          type="button"
                          onClick={handleCopySummary}
                          className="w-full flex items-center justify-between px-5 py-3.5 border border-[#161514]/25 text-[#161514] hover:border-[#161514] transition-colors cursor-pointer"
                        >
                          <span className="font-meta">
                            {copiedSummary ? "COPIED BRIEF SUMMARY" : "COPY BRIEF SUMMARY"}
                          </span>
                          {copiedSummary ? (
                            <Check className="w-4 h-4 text-[#7A6A53]" strokeWidth={1.25} />
                          ) : (
                            <Copy className="w-4 h-4" strokeWidth={1.25} />
                          )}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-[var(--hairline)] pb-8">
                        <div>
                          <span className="font-meta text-[#625D55] block mb-1.5">
                            ATELIER COORDINATES
                          </span>
                          <p className="font-ledger text-xs text-[#161514]">
                            {STUDIO_CONFIG.coordinates}
                          </p>
                          <p className="text-xs text-[#625D55] mt-1">{STUDIO_CONFIG.address}</p>
                        </div>
                        <div>
                          <span className="font-meta text-[#625D55] block mb-1.5">
                            DIRECT EMAIL FALLBACK
                          </span>
                          <a
                            href={`mailto:${STUDIO_CONFIG.email}?subject=${encodeURIComponent(
                              `Commission Inquiry — ${dossierRef}`
                            )}`}
                            className="text-xs text-[#161514] underline underline-offset-4 decoration-[#7A6A53] block"
                          >
                            {STUDIO_CONFIG.email}
                          </a>
                          <p className="font-ledger text-xs text-[#625D55] mt-1">
                            {STUDIO_CONFIG.phone}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          type="button"
                          onClick={closeCommission}
                          className="flex-1 px-6 py-4 bg-[#141312] text-[#F3F0EA] font-meta hover:bg-[#7A6A53] transition-colors cursor-pointer"
                        >
                          RETURN TO EXHIBITION
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="px-6 py-4 border border-[#161514]/25 text-[#161514] font-meta hover:border-[#161514] transition-colors cursor-pointer"
                        >
                          NEW BRIEF
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="px-7 sm:px-10 py-5 border-t border-[var(--hairline)] flex items-center justify-between text-[#625D55]">
                <span className="font-ledger">{STUDIO_CONFIG.name}</span>
                <span className="font-ledger">{STUDIO_CONFIG.city}</span>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </CommissionContext.Provider>
  );
}
