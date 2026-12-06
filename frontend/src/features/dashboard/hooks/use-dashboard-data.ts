"use client";

import { useQuery } from "@tanstack/react-query";
import type { CompanyFilter } from "@/features/companies/types";
import { getDashboardData } from "@/features/dashboard/services/dashboard-service";

export function useDashboardData(companyId: CompanyFilter, rangeDays: number) {
  return useQuery({
    queryKey: ["dashboard", companyId, rangeDays],
    queryFn: () => getDashboardData(companyId, rangeDays),
  });
}
