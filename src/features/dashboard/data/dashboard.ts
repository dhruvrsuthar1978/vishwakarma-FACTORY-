import type { DashboardData } from "@/features/dashboard/types";

const deliveries: DashboardData["deliveries"] = [
  { id: "dc-1048", number: "DC-2026-1048", companyId: "vishwakarma-industries", company: "Vishwakarma Industries", factory: "Bhiwandi Unit 01", building: "Cedar Heights, Thane", date: "2026-12-06", status: "In Transit" },
  { id: "dc-1047", number: "DC-2026-1047", companyId: "skd-wood-works", company: "SKD Wood Works", factory: "Vasai Woodshop", building: "Meridian Towers, Mumbai", date: "2026-12-06", status: "Partially Received" },
  { id: "dc-1046", number: "DC-2026-1046", companyId: "vishwakarma-furniture", company: "Vishwakarma Furniture", factory: "Vasai Furniture Works", building: "Palm Grove Residences, Pune", date: "2026-12-05", status: "Received" },
  { id: "dc-1045", number: "DC-2026-1045", companyId: "svi-wood-marbles", company: "SVI Wood & Marbles", factory: "Silvassa Stone & Wood", building: "The Arbour, Navi Mumbai", date: "2026-12-05", status: "Dispatched" },
  { id: "dc-1044", number: "DC-2026-1044", companyId: "vishwakarma-enterprises", company: "Vishwakarma Enterprises", factory: "Bhiwandi Unit 02", building: "Northstar Business Park, Mumbai", date: "2026-12-04", status: "Received" },
  { id: "dc-1043", number: "DC-2026-1043", companyId: "vishwakarma-industries", company: "Vishwakarma Industries", factory: "Bhiwandi Unit 01", building: "Cedar Heights, Thane", date: "2026-12-04", status: "Partially Received" },
  { id: "dc-1042", number: "DC-2026-1042", companyId: "skd-wood-works", company: "SKD Wood Works", factory: "Vasai Woodshop", building: "Olive Court, Mumbai", date: "2026-12-03", status: "In Transit" },
  { id: "dc-1041", number: "DC-2026-1041", companyId: "vishwakarma-furniture", company: "Vishwakarma Furniture", factory: "Vasai Furniture Works", building: "The Arbour, Navi Mumbai", date: "2026-11-27", status: "Dispatched" },
];

const inventory: DashboardData["inventory"] = [
  { product: "Teak plywood, 18 mm", sku: "PLY-TK-018", factory: "Bhiwandi Unit 01", companyId: "vishwakarma-industries", physical: 420, reserved: 296, inTransit: 120, unit: "sheets", reorderAt: 180 },
  { product: "Engineered oak flooring", sku: "FLR-OAK-12", factory: "Silvassa Stone & Wood", companyId: "svi-wood-marbles", physical: 86, reserved: 74, inTransit: 48, unit: "boxes", reorderAt: 60 },
  { product: "Modular kitchen carcass", sku: "KIT-MOD-24", factory: "Vasai Furniture Works", companyId: "vishwakarma-furniture", physical: 32, reserved: 28, inTransit: 16, unit: "sets", reorderAt: 40 },
  { product: "Marine plywood, 12 mm", sku: "PLY-MR-012", factory: "Vasai Woodshop", companyId: "skd-wood-works", physical: 205, reserved: 112, inTransit: 60, unit: "sheets", reorderAt: 100 },
  { product: "Italian marble, Statuario", sku: "MRB-STA-24", factory: "Silvassa Stone & Wood", companyId: "svi-wood-marbles", physical: 54, reserved: 42, inTransit: 24, unit: "slabs", reorderAt: 36 },
];

export const dashboardData: DashboardData = {
  summary: { totalCompanies: 5, totalFactories: 8, activeBuildings: 24, pendingApprovals: 7 },
  deliveries,
  inventory,
  activity: [
    { id: "act-1", title: "Partial receipt recorded", detail: "R. Desai received 48 of 64 engineered oak flooring boxes · DC-2026-1047", time: "12 min ago", initials: "RD" },
    { id: "act-2", title: "Challan approved for dispatch", detail: "DC-2026-1048 · Cedar Heights, Thane", time: "38 min ago", initials: "AM" },
    { id: "act-3", title: "Requirement updated", detail: "Teak plywood, 18 mm · Northstar Business Park", time: "1 hr ago", initials: "SK" },
    { id: "act-4", title: "New quotation sent", detail: "QT-2026-0216 · Meridian Towers, Mumbai", time: "2 hr ago", initials: "PJ" },
  ],
  actions: [
    { id: "approvals", label: "DCs awaiting approval", detail: "Oldest pending for 2 days", count: 7, href: "/delivery-challans?status=Draft", icon: "approval" },
    { id: "stock", label: "Low-stock alerts", detail: "Across 3 factory locations", count: 3, href: "/inventory?stock=low", icon: "stock" },
    { id: "materials", label: "Buildings with outstanding materials", detail: "Requirements not yet fulfilled", count: 6, href: "/buildings?materials=outstanding", icon: "building" },
  ],
  deliveryCounts: { dispatched: 18, inTransit: 12, partiallyReceived: 6, received: 94 },
};
