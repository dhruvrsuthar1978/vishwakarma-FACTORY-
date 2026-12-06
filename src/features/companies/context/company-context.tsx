"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { CompanyFilter } from "@/features/companies/types";

interface CompanyContextValue {
  companyId: CompanyFilter;
  setCompanyId: (companyId: CompanyFilter) => void;
}

const CompanyContext = createContext<CompanyContextValue | null>(null);

export function CompanyProvider({ children }: { children: ReactNode }) {
  const [companyId, setCompanyId] = useState<CompanyFilter>("all");
  const value = useMemo(() => ({ companyId, setCompanyId }), [companyId]);
  return <CompanyContext.Provider value={value}>{children}</CompanyContext.Provider>;
}

export function useCompanyContext() {
  const context = useContext(CompanyContext);
  if (!context) throw new Error("useCompanyContext must be used within CompanyProvider");
  return context;
}
