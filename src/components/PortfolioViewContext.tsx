"use client";

import React, { createContext, useContext, useState } from "react";

export type PortfolioViewMode = "EDITORIAL" | "INDEX";

interface PortfolioViewContextValue {
  viewMode: PortfolioViewMode;
  setViewMode: (mode: PortfolioViewMode) => void;
}

const PortfolioViewContext = createContext<PortfolioViewContextValue>({
  viewMode: "EDITORIAL",
  setViewMode: () => {},
});

export function usePortfolioView() {
  return useContext(PortfolioViewContext);
}

export function PortfolioViewProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = useState<PortfolioViewMode>("EDITORIAL");

  return (
    <PortfolioViewContext.Provider value={{ viewMode, setViewMode }}>
      {children}
    </PortfolioViewContext.Provider>
  );
}
