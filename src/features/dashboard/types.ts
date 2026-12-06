export type DeliveryStatus =
  | "Dispatched"
  | "In Transit"
  | "Partially Received"
  | "Received"
  | "Draft"
  | "Cancelled";

export interface DashboardSummary {
  totalCompanies: number;
  totalFactories: number;
  activeBuildings: number;
  pendingApprovals: number;
}

export interface DeliveryChallan {
  id: string;
  number: string;
  companyId: string;
  company: string;
  factory: string;
  building: string;
  date: string;
  status: DeliveryStatus;
}

export interface InventoryItem {
  product: string;
  sku: string;
  factory: string;
  companyId: string;
  physical: number;
  reserved: number;
  inTransit: number;
  unit: string;
  reorderAt: number;
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  initials: string;
}

export interface PendingAction {
  id: string;
  label: string;
  detail: string;
  count: number;
  href: string;
  icon: "approval" | "stock" | "building";
}

export interface DashboardData {
  summary: DashboardSummary;
  deliveries: DeliveryChallan[];
  inventory: InventoryItem[];
  activity: ActivityItem[];
  actions: PendingAction[];
  deliveryCounts: {
    dispatched: number;
    inTransit: number;
    partiallyReceived: number;
    received: number;
  };
}
