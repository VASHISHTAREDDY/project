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

const LIQUID_EASE: [number, number, number, number] = [0.19, 1, 0.22, 1];

const formContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.12,
    },
  },
};

const formItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: LIQUID_EASE },
  },
};

export function CommissionProvider({ children }: { children: React.ReactNode }) {
  const { setLocked } = useSmoothScroll();
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [dossierCode, setDossierCode] = useState("AM-2026-01");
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
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCommission();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, closeCommission]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.siteLocation.trim()) {
      setErrorMessage("Please enter your name, email or phone, and site location.");
      return;
    }
    setErrorMessage(null);
    const seed = 100 + ((form.name.trim().length * 41 + form.siteLocation.length * 19) % 899);
    setDossierCode(`AM-${STUDIO_CONFIG.copyrightYear}-${seed}`);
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
            {/* Progressive Blur Obsidian Backdrop */}
            <motion.div
              initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
              animate={{ opacity: 1, backdropFilter: "blur(8px)" }}
              exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
              transition={{ duration: 0.6, ease: LIQUID_EASE }}
              onClick={closeCommission}
              className="fixed inset-0 bg-[#121110]/55"
            />

            {/* Travertine Slide-Over Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.85, ease: LIQUID_EASE }}
              data-lenis-prevent
              className="relative z-10 w-full max-w-xl h-full overflow-y-auto bg-[#EAE5DC] text-[#181715] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between px-8 sm:px-12 h-[76px] border-b border-[var(--hairline)] sticky top-0 bg-[#EAE5DC]/95 backdrop-blur-sm z-10">
                  <span className="font-whisper text-[#8A7254]">PRIVATE COMMISSION</span>
                  <button
                    type="button"
                    onClick={closeCommission}
                    aria-label="Close commission drawer"
                    className="p-2 -mr-2 text-[#181715] hover:text-[#8A7254] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" strokeWidth={1.1} />
                  </button>
                </div>

                <div className="px-8 sm:px-12 py-12">
                  {!submitted ? (
                    <motion.form
                      variants={formContainerVariants}
                      initial="hidden"
                      animate="visible"
                      onSubmit={handleSubmit}
                      className="space-y-9"
                      noValidate
                    >
                      <motion.div variants={formItemVariants} className="space-y-3">
                        <h2 className="font-cinema text-4xl sm:text-5xl text-[#181715]">
                          Begin a Dialogue
                        </h2>
                        <p className="font-literary text-base text-[#666159]">
                          We undertake select residential, estate, and hospitality commissions
                          beginning at {STUDIO_CONFIG.minimumCommission}.
                        </p>
                      </motion.div>

                      <motion.div
                        variants={formItemVariants}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-8"
                      >
                        <div>
                          <label htmlFor="comm-name" className="block font-whisper text-[#666159] mb-2">
                            NAME *
                          </label>
                          <input
                            id="comm-name"
                            type="text"
                            required
                            placeholder="Aarav Mehta"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full bg-transparent border-b border-[#181715]/25 focus:border-[#181715] py-2.5 text-sm text-[#181715] placeholder:text-[#666159]/50 outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label htmlFor="comm-contact" className="block font-whisper text-[#666159] mb-2">
                            EMAIL / PHONE *
                          </label>
                          <input
                            id="comm-contact"
                            type="text"
                            required
                            placeholder="name@domain.com"
                            value={form.contact}
                            onChange={(e) => setForm({ ...form, contact: e.target.value })}
                            className="w-full bg-transparent border-b border-[#181715]/25 focus:border-[#181715] py-2.5 text-sm text-[#181715] placeholder:text-[#666159]/50 outline-none transition-colors"
                          />
                        </div>
                      </motion.div>

                      <motion.div variants={formItemVariants}>
                        <span className="block font-whisper text-[#666159] mb-3">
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
                                    ? "bg-[#121110] text-[#F4F1EA] border-[#121110]"
                                    : "bg-transparent text-[#181715] border-[#181715]/20 hover:border-[#8A7254]"
                                }`}
                              >
                                {item}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>

                      <motion.div
                        variants={formItemVariants}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-8"
                      >
                        <div>
                          <label htmlFor="comm-location" className="block font-whisper text-[#666159] mb-2">
                            SITE LOCATION *
                          </label>
                          <input
                            id="comm-location"
                            type="text"
                            required
                            placeholder="Jubilee Hills, Hyderabad"
                            value={form.siteLocation}
                            onChange={(e) => setForm({ ...form, siteLocation: e.target.value })}
                            className="w-full bg-transparent border-b border-[#181715]/25 focus:border-[#181715] py-2.5 text-sm text-[#181715] placeholder:text-[#666159]/50 outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label htmlFor="comm-scale" className="block font-whisper text-[#666159] mb-2">
                            APPROX. SCALE (SQ.FT)
                          </label>
                          <input
                            id="comm-scale"
                            type="text"
                            placeholder="14,500 sq.ft"
                            value={form.scaleSqFt}
                            onChange={(e) => setForm({ ...form, scaleSqFt: e.target.value })}
                            className="w-full bg-transparent border-b border-[#181715]/25 focus:border-[#181715] py-2.5 text-sm text-[#181715] placeholder:text-[#666159]/50 outline-none transition-colors"
                          />
                        </div>
                      </motion.div>

                      <motion.div variants={formItemVariants}>
                        <span className="block font-whisper text-[#666159] mb-3">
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
                                    ? "bg-[#121110] text-[#F4F1EA] border-[#121110]"
                                    : "bg-transparent text-[#181715] border-[#181715]/20 hover:border-[#8A7254]"
                                }`}
                              >
                                {tier}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>

                      <motion.div variants={formItemVariants}>
                        <label htmlFor="comm-brief" className="block font-whisper text-[#666159] mb-2">
                          BRIEF
                        </label>
                        <textarea
                          id="comm-brief"
                          rows={3}
                          placeholder="Share your site context, spatial mood, and timeline..."
                          value={form.brief}
                          onChange={(e) => setForm({ ...form, brief: e.target.value })}
                          className="w-full bg-transparent border-b border-[#181715]/25 focus:border-[#181715] py-2.5 text-sm text-[#181715] placeholder:text-[#666159]/50 outline-none transition-colors resize-none"
                        />
                      </motion.div>

                      {errorMessage && (
                        <p className="text-xs text-[#8A3B2E] border-l-2 border-[#8A3B2E] pl-3 py-1">
                          {errorMessage}
                        </p>
                      )}

                      <motion.div variants={formItemVariants}>
                        <button
                          type="submit"
                          className="w-full flex items-center justify-between px-6 py-4 bg-[#121110] text-[#F4F1EA] hover:bg-[#8A7254] transition-colors cursor-pointer"
                        >
                          <span className="font-whisper">SUBMIT COMMISSION BRIEF</span>
                          <ArrowRight className="w-4 h-4" strokeWidth={1.1} />
                        </button>
                      </motion.div>
                    </motion.form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.55, ease: LIQUID_EASE }}
                      className="space-y-8 py-4"
                    >
                      <div className="space-y-3 border-b border-[var(--hairline)] pb-8">
                        <span className="font-whisper text-[#8A7254] block">
                          COMMISSION DOSSIER · {dossierCode}
                        </span>
                        <h3 className="font-cinema text-4xl sm:text-5xl text-[#181715]">
                          Thank you, {form.name}.
                        </h3>
                        <p className="font-literary text-base text-[#666159]">
                          Your spatial brief for{" "}
                          <span className="text-[#181715]">{form.siteLocation}</span> ({form.typology}
                          ) is logged. A Principal Architect will write within 48 hours to arrange a
                          private consultation.
                        </p>
                      </div>

                      <div className="space-y-2 border-b border-[var(--hairline)] pb-8 text-sm">
                        <span className="font-whisper text-[#666159] block">STUDIO DESK</span>
                        <a
                          href={`mailto:${STUDIO_CONFIG.email}`}
                          className="text-[#181715] underline underline-offset-4 decoration-[#8A7254] block"
                        >
                          {STUDIO_CONFIG.email}
                        </a>
                        <p className="text-xs text-[#666159]">{STUDIO_CONFIG.address}</p>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          type="button"
                          onClick={closeCommission}
                          className="flex-1 px-6 py-4 bg-[#121110] text-[#F4F1EA] font-whisper hover:bg-[#8A7254] transition-colors cursor-pointer"
                        >
                          RETURN TO EXHIBITION
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="px-6 py-4 border border-[#181715]/25 text-[#181715] font-whisper hover:border-[#181715] transition-colors cursor-pointer"
                        >
                          NEW BRIEF
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="px-8 sm:px-12 py-5 border-t border-[var(--hairline)] flex items-center justify-between text-[#666159] font-whisper text-[10px]">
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
