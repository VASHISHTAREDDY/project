"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { STUDIO_CONFIG } from "@/config/studio";
import { useSmoothScroll } from "@/components/SmoothScroll";

export type CommissionTypology =
  | "Private Residence"
  | "Luxury Villa / Estate"
  | "Boutique Hospitality"
  | "Spatial Sanctuary";

export type InvestmentTier = "₹1 Cr – ₹3 Cr" | "₹3 Cr – ₹7 Cr" | "₹7 Cr+";

const TYPOLOGIES: CommissionTypology[] = [
  "Private Residence",
  "Luxury Villa / Estate",
  "Boutique Hospitality",
  "Spatial Sanctuary",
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
  name: string;
  contact: string;
  typology: CommissionTypology;
  siteLocation: string;
  scaleSqFt: string;
  investmentTier: InvestmentTier;
  brief: string;
}

const INITIAL_FORM: CommissionFormState = {
  name: "",
  contact: "",
  typology: "Private Residence",
  siteLocation: "",
  scaleSqFt: "",
  investmentTier: "₹3 Cr – ₹7 Cr",
  brief: "",
};

const DRAWER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CommissionProvider({ children }: { children: React.ReactNode }) {
  const { setLocked } = useSmoothScroll();
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [dossierCode, setDossierCode] = useState("SM-2026-01");
  const [form, setForm] = useState<CommissionFormState>(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const openCommission = useCallback((typology?: CommissionTypology) => {
    if (typology) {
      setForm((prev) => ({ ...prev, typology }));
    }
    setSubmitted(false);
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
      if (e.key === "Escape") closeCommission();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeCommission]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.siteLocation.trim()) {
      setErrorMessage("Please enter your name, email or phone, and site location.");
      return;
    }
    setErrorMessage(null);
    const seed = 100 + ((form.name.trim().length * 41 + form.siteLocation.length * 19) % 899);
    setDossierCode(`SM-${STUDIO_CONFIG.copyrightYear}-${seed}`);
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setSubmitted(false);
    setErrorMessage(null);
  };

  return (
    <CommissionContext.Provider value={{ isOpen, openCommission, closeCommission }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Private Commission Drawer"
            className="fixed inset-0 z-50 flex justify-end"
          >
            {/* Obsidian Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: DRAWER_EASE }}
              onClick={closeCommission}
              className="fixed inset-0 bg-[#0E0D0C]/60 backdrop-blur-[2px]"
            />

            {/* Limestone Slide-Over Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.55, ease: DRAWER_EASE }}
              data-lenis-prevent
              className="relative z-10 w-full max-w-xl h-full overflow-y-auto bg-[#F5F2EB] text-[#121110] flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between px-8 sm:px-12 h-[76px] border-b border-[var(--rule-dark)] sticky top-0 bg-[#F5F2EB]/95 backdrop-blur-sm z-10">
                  <span className="font-whisper text-[#9C8265]">PRIVATE COMMISSION</span>
                  <button
                    type="button"
                    onClick={closeCommission}
                    aria-label="Close enquiry drawer"
                    className="p-2 -mr-2 text-[#121110] hover:text-[#9C8265] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.1} />
                  </button>
                </div>

                {/* Body */}
                <div className="px-8 sm:px-12 py-12">
                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-10" noValidate>
                      <div className="space-y-3">
                        <h2 className="font-cinema text-4xl sm:text-5xl text-[#121110]">
                          Begin a Dialogue
                        </h2>
                        <p className="font-literary text-base text-[#6C665E]">
                          We undertake select private commissions beginning at{" "}
                          {STUDIO_CONFIG.minimumCommission}. Share your site context below.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                          <label htmlFor="comm-name" className="block font-whisper text-[#6C665E] mb-2">
                            NAME *
                          </label>
                          <input
                            id="comm-name"
                            type="text"
                            required
                            placeholder="Aarav Mehta"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full bg-transparent border-b border-[#121110]/25 focus:border-[#121110] py-2.5 text-sm text-[#121110] placeholder:text-[#6C665E]/50 outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label htmlFor="comm-contact" className="block font-whisper text-[#6C665E] mb-2">
                            EMAIL / PHONE *
                          </label>
                          <input
                            id="comm-contact"
                            type="text"
                            required
                            placeholder="name@domain.com"
                            value={form.contact}
                            onChange={(e) => setForm({ ...form, contact: e.target.value })}
                            className="w-full bg-transparent border-b border-[#121110]/25 focus:border-[#121110] py-2.5 text-sm text-[#121110] placeholder:text-[#6C665E]/50 outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <span className="block font-whisper text-[#6C665E] mb-3">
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
                                className={`text-left px-4 py-3 text-xs border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#0E0D0C] text-[#F5F2EB] border-[#0E0D0C]"
                                    : "bg-transparent text-[#121110] border-[#121110]/20 hover:border-[#9C8265]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                          <label htmlFor="comm-location" className="block font-whisper text-[#6C665E] mb-2">
                            SITE LOCATION *
                          </label>
                          <input
                            id="comm-location"
                            type="text"
                            required
                            placeholder="Jubilee Hills, Hyderabad"
                            value={form.siteLocation}
                            onChange={(e) => setForm({ ...form, siteLocation: e.target.value })}
                            className="w-full bg-transparent border-b border-[#121110]/25 focus:border-[#121110] py-2.5 text-sm text-[#121110] placeholder:text-[#6C665E]/50 outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label htmlFor="comm-scale" className="block font-whisper text-[#6C665E] mb-2">
                            APPROX. SCALE (SQ.FT)
                          </label>
                          <input
                            id="comm-scale"
                            type="text"
                            placeholder="14,500 sq.ft"
                            value={form.scaleSqFt}
                            onChange={(e) => setForm({ ...form, scaleSqFt: e.target.value })}
                            className="w-full bg-transparent border-b border-[#121110]/25 focus:border-[#121110] py-2.5 text-sm text-[#121110] placeholder:text-[#6C665E]/50 outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <span className="block font-whisper text-[#6C665E] mb-3">
                          INVESTMENT TIER
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {INVESTMENT_TIERS.map((tier) => {
                            const active = form.investmentTier === tier;
                            return (
                              <button
                                key={tier}
                                type="button"
                                onClick={() => setForm({ ...form, investmentTier: tier })}
                                className={`px-3 py-3 text-center text-xs border transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#0E0D0C] text-[#F5F2EB] border-[#0E0D0C]"
                                    : "bg-transparent text-[#121110] border-[#121110]/20 hover:border-[#9C8265]"
                                }`}
                              >
                                {tier}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="comm-brief" className="block font-whisper text-[#6C665E] mb-2">
                          BRIEF
                        </label>
                        <textarea
                          id="comm-brief"
                          rows={3}
                          placeholder="Describe your site, atmosphere, and desired timeline..."
                          value={form.brief}
                          onChange={(e) => setForm({ ...form, brief: e.target.value })}
                          className="w-full bg-transparent border-b border-[#121110]/25 focus:border-[#121110] py-2.5 text-sm text-[#121110] placeholder:text-[#6C665E]/50 outline-none transition-colors resize-none"
                        />
                      </div>

                      {errorMessage && (
                        <p className="text-xs text-[#8A3B2E] border-l-2 border-[#8A3B2E] pl-3 py-1">
                          {errorMessage}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full flex items-center justify-between px-6 py-4 bg-[#0E0D0C] text-[#F5F2EB] hover:bg-[#9C8265] transition-colors cursor-pointer"
                      >
                        <span className="font-whisper">SUBMIT COMMISSION BRIEF</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.1} />
                      </button>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: DRAWER_EASE }}
                      className="space-y-8 py-4"
                    >
                      <div className="space-y-3 border-b border-[var(--rule-dark)] pb-8">
                        <span className="font-whisper text-[#9C8265] block">
                          COMMISSION DOSSIER · {dossierCode}
                        </span>
                        <h3 className="font-cinema text-4xl sm:text-5xl text-[#121110]">
                          Thank you, {form.name}.
                        </h3>
                        <p className="font-literary text-base text-[#6C665E]">
                          Your spatial brief for{" "}
                          <span className="text-[#121110]">{form.siteLocation}</span> ({form.typology}
                          ) has been received. A Principal Architect will write within 48 hours to
                          arrange a private studio consultation.
                        </p>
                      </div>

                      <div className="space-y-2 border-b border-[var(--rule-dark)] pb-8 text-sm">
                        <span className="font-whisper text-[#6C665E] block">DIRECT STUDIO DESK</span>
                        <a
                          href={`mailto:${STUDIO_CONFIG.email}`}
                          className="text-[#121110] underline underline-offset-4 decoration-[#9C8265] block"
                        >
                          {STUDIO_CONFIG.email}
                        </a>
                        <p className="text-xs text-[#6C665E]">{STUDIO_CONFIG.address}</p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          type="button"
                          onClick={closeCommission}
                          className="flex-1 px-6 py-4 bg-[#0E0D0C] text-[#F5F2EB] font-whisper hover:bg-[#9C8265] transition-colors cursor-pointer"
                        >
                          RETURN TO SITE
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="px-6 py-4 border border-[#121110]/25 text-[#121110] font-whisper hover:border-[#121110] transition-colors cursor-pointer"
                        >
                          NEW BRIEF
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="px-8 sm:px-12 py-5 border-t border-[var(--rule-dark)] flex items-center justify-between text-[#6C665E] font-whisper text-[10px]">
                <span>{STUDIO_CONFIG.name}</span>
                <span>{STUDIO_CONFIG.city}</span>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </CommissionContext.Provider>
  );
}
