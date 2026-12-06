import { dashboardData } from "@/features/dashboard/data/dashboard";
import type { CompanyFilter } from "@/features/companies/types";
import type { DashboardData } from "@/features/dashboard/types";

const companyMetrics: Record<string, Pick<DashboardData, "summary" | "deliveryCounts">> = {
  "vishwakarma-industries": {
    summary: { totalCompanies: 1, totalFactories: 2, activeBuildings: 8, pendingApprovals: 3 },
    deliveryCounts: { dispatched: 5, inTransit: 4, partiallyReceived: 2, received: 31 },
  },
  "skd-wood-works": {
    summary: { totalCompanies: 1, totalFactories: 2, activeBuildings: 5, pendingApprovals: 1 },
    deliveryCounts: { dispatched: 3, inTransit: 2, partiallyReceived: 1, received: 18 },
  },
  "vishwakarma-furniture": {
    summary: { totalCompanies: 1, totalFactories: 1, activeBuildings: 4, pendingApprovals: 1 },
    deliveryCounts: { dispatched: 4, inTransit: 2, partiallyReceived: 1, received: 16 },
  },
  "vishwakarma-enterprises": {
    summary: { totalCompanies: 1, totalFactories: 1, activeBuildings: 3, pendingApprovals: 1 },
    deliveryCounts: { dispatched: 2, inTransit: 1, partiallyReceived: 0, received: 12 },
  },
  "svi-wood-marbles": {
    summary: { totalCompanies: 1, totalFactories: 2, activeBuildings: 4, pendingApprovals: 1 },
    deliveryCounts: { dispatched: 4, inTransit: 3, partiallyReceived: 2, received: 17 },
  },
};

export async function getDashboardData(companyId: CompanyFilter, rangeDays: number): Promise<DashboardData> {
  const metrics = companyId === "all" ? undefined : companyMetrics[companyId];
  if (companyId !== "all" && !metrics) throw new Error(`Unknown company: ${companyId}`);

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - rangeDays);
  const deliveries = dashboardData.deliveries.filter((item) =>
    (companyId === "all" || item.companyId === companyId) &&
    new Date(`${item.date}T12:00:00`).getTime() >= cutoff.getTime()
  );
  const inventory = dashboardData.inventory.filter((item) => companyId === "all" || item.companyId === companyId);
  const pendingApprovals = metrics?.summary.pendingApprovals ?? dashboardData.summary.pendingApprovals;

  return {
    ...dashboardData,
    ...(metrics ?? {}),
    deliveries,
    inventory,
    actions: dashboardData.actions.map((action) => {
      if (action.id === "approvals") return { ...action, count: pendingApprovals };
      if (action.id === "stock") return { ...action, count: inventory.filter((item) => item.physical - item.reserved < item.reorderAt).length };
      if (action.id === "materials" && metrics) return { ...action, count: Math.max(1, Math.round(metrics.summary.activeBuildings / 4)) };
      return action;
    }),
  };
}
