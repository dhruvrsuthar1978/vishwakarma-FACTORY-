export interface WorkspaceRow {
  id: string;
  values: string[];
  status?: string;
}

export interface WorkspacePageConfig {
  title: string;
  description: string;
  eyebrow: string;
  columns: string[];
  rows: WorkspaceRow[];
  searchPlaceholder: string;
  actionLabel?: string;
  actionHref?: string;
  statusOptions?: string[];
  emptyTitle?: string;
}

export const workspacePages: Record<string, WorkspacePageConfig> = {
  companies: {
    title: "Companies & Factories",
    description: "Manage the companies in your group and their operating locations.",
    eyebrow: "Organisation",
    columns: ["Company / factory", "Location", "Factory manager", "Active projects", "Status"],
    searchPlaceholder: "Search companies or factories…",
    actionLabel: "Add company",
    rows: [
      { id: "c1", values: ["Vishwakarma Industries · Bhiwandi Unit 01", "Bhiwandi, Maharashtra", "Mahesh Patil", "8 buildings", "Active"], status: "Active" },
      { id: "c2", values: ["Vishwakarma Industries · Bhiwandi Unit 02", "Bhiwandi, Maharashtra", "Sanjay Kulkarni", "5 buildings", "Active"], status: "Active" },
      { id: "c3", values: ["SKD Wood Works · Vasai Woodshop", "Vasai, Maharashtra", "Rohit Desai", "5 buildings", "Active"], status: "Active" },
      { id: "c4", values: ["Vishwakarma Furniture · Vasai Furniture Works", "Vasai, Maharashtra", "Prakash Jadhav", "4 buildings", "Active"], status: "Active" },
      { id: "c5", values: ["SVI Wood & Marbles · Silvassa Stone & Wood", "Silvassa, Dadra & Nagar Haveli", "Ajay Shah", "4 buildings", "Active"], status: "Active" },
      { id: "c6", values: ["Vishwakarma Enterprises · Bhiwandi", "Bhiwandi, Maharashtra", "Nilesh More", "3 buildings", "Active"], status: "Active" },
    ],
  },
  inventory: {
    title: "Inventory",
    description: "Track stock by factory. Available quantities exclude stock already reserved for projects.",
    eyebrow: "Stock control",
    columns: ["Product", "Factory", "Physical", "Reserved", "Available", "In transit"],
    searchPlaceholder: "Search product, SKU or factory…",
    actionLabel: "Stock movements",
    actionHref: "/inventory/movements",
    rows: [
      { id: "i1", values: ["Teak plywood, 18 mm · PLY-TK-018", "Bhiwandi Unit 01", "420 sheets", "296 sheets", "124 sheets", "120 sheets"], status: "In stock" },
      { id: "i2", values: ["Engineered oak flooring · FLR-OAK-12", "Silvassa Stone & Wood", "86 boxes", "74 boxes", "12 boxes", "48 boxes"], status: "Low stock" },
      { id: "i3", values: ["Modular kitchen carcass · KIT-MOD-24", "Vasai Furniture Works", "32 sets", "28 sets", "4 sets", "16 sets"], status: "Low stock" },
      { id: "i4", values: ["Marine plywood, 12 mm · PLY-MR-012", "Vasai Woodshop", "205 sheets", "112 sheets", "93 sheets", "60 sheets"], status: "In stock" },
      { id: "i5", values: ["Italian marble, Statuario · MRB-STA-24", "Silvassa Stone & Wood", "54 slabs", "42 slabs", "12 slabs", "24 slabs"], status: "Low stock" },
    ],
  },
  movements: {
    title: "Stock movements",
    description: "Review receipts, reservations and dispatches recorded at each factory.",
    eyebrow: "Inventory",
    columns: ["Reference", "Movement", "Product", "Factory", "Quantity", "Date"],
    searchPlaceholder: "Search reference, product or factory…",
    rows: [
      { id: "m1", values: ["GRN-2026-0831", "Goods received", "Teak plywood, 18 mm", "Bhiwandi Unit 01", "+240 sheets", "06 Dec 2026"] },
      { id: "m2", values: ["DC-2026-1048", "Dispatch", "Teak plywood, 18 mm", "Bhiwandi Unit 01", "−64 sheets", "06 Dec 2026"] },
      { id: "m3", values: ["RES-2026-0416", "Project reservation", "Modular kitchen carcass", "Vasai Furniture Works", "−12 sets", "05 Dec 2026"] },
      { id: "m4", values: ["GRN-2026-0826", "Goods received", "Italian marble, Statuario", "Silvassa Stone & Wood", "+18 slabs", "04 Dec 2026"] },
    ],
  },
  clients: {
    title: "Clients",
    description: "Keep client contacts and the buildings they manage in one place.",
    eyebrow: "Relationships",
    columns: ["Client", "Primary contact", "Buildings", "Open quotations", "Status"],
    searchPlaceholder: "Search clients or contacts…",
    actionLabel: "Add client",
    rows: [
      { id: "cl1", values: ["Cedar Developers", "R. Desai · +91 98204 11832", "3 buildings", "2 quotations", "Active"], status: "Active" },
      { id: "cl2", values: ["Meridian Properties", "P. Nair · +91 98201 44267", "2 buildings", "1 quotation", "Active"], status: "Active" },
      { id: "cl3", values: ["Palm Grove Constructions", "S. Shah · +91 98211 30419", "2 buildings", "1 quotation", "Active"], status: "Active" },
      { id: "cl4", values: ["Northstar Realty Group", "A. Mehta · +91 98190 87125", "1 building", "3 quotations", "Active"], status: "Active" },
    ],
  },
  buildings: {
    title: "Buildings",
    description: "Follow project requirements, deliveries and handler assignments by building.",
    eyebrow: "Projects",
    columns: ["Building", "Client", "Location", "Assigned handlers", "Materials"],
    searchPlaceholder: "Search buildings, clients or handlers…",
    actionLabel: "Add building",
    rows: [
      { id: "b1", values: ["Cedar Heights", "Cedar Developers", "Thane, Maharashtra", "R. Desai, A. More", "2 outstanding"], status: "Outstanding" },
      { id: "b2", values: ["Meridian Towers", "Meridian Properties", "Mumbai, Maharashtra", "P. Nair", "1 outstanding"], status: "Outstanding" },
      { id: "b3", values: ["Palm Grove Residences", "Palm Grove Constructions", "Pune, Maharashtra", "S. Shah, N. Rao", "On track"], status: "On track" },
      { id: "b4", values: ["The Arbour", "Cedar Developers", "Navi Mumbai, Maharashtra", "A. Kulkarni", "3 outstanding"], status: "Outstanding" },
      { id: "b5", values: ["Northstar Business Park", "Northstar Realty Group", "Mumbai, Maharashtra", "M. Joshi, V. Patil", "On track"], status: "On track" },
    ],
  },
  "delivery-challans": {
    title: "Delivery challans",
    description: "Manage approvals, dispatches and receipts from every factory to every building.",
    eyebrow: "Dispatch",
    columns: ["DC number", "Company / factory", "Destination", "Date", "Status"],
    searchPlaceholder: "Search DC number, company or destination…",
    actionLabel: "Create challan",
    actionHref: "/delivery-challans/new",
    statusOptions: ["Draft", "Dispatched", "In Transit", "Partially Received", "Received", "Cancelled"],
    rows: [
      { id: "dc-1048", values: ["DC-2026-1048", "Vishwakarma Industries · Bhiwandi Unit 01", "Cedar Heights, Thane", "06 Dec 2026", "In Transit"], status: "In Transit" },
      { id: "dc-1047", values: ["DC-2026-1047", "SKD Wood Works · Vasai Woodshop", "Meridian Towers, Mumbai", "06 Dec 2026", "Partially Received"], status: "Partially Received" },
      { id: "dc-1046", values: ["DC-2026-1046", "Vishwakarma Furniture · Vasai Furniture Works", "Palm Grove Residences, Pune", "05 Dec 2026", "Received"], status: "Received" },
      { id: "dc-1045", values: ["DC-2026-1045", "SVI Wood & Marbles · Silvassa", "The Arbour, Navi Mumbai", "05 Dec 2026", "Dispatched"], status: "Dispatched" },
      { id: "dc-1044", values: ["DC-2026-1044", "Vishwakarma Enterprises · Bhiwandi", "Northstar Business Park, Mumbai", "04 Dec 2026", "Received"], status: "Received" },
      { id: "dc-1043", values: ["DC-2026-1043", "Vishwakarma Industries · Bhiwandi Unit 01", "Cedar Heights, Thane", "04 Dec 2026", "Partially Received"], status: "Partially Received" },
    ],
  },
  quotations: {
    title: "Quotations",
    description: "Track proposed materials and company-specific pricing for each client.",
    eyebrow: "Sales",
    columns: ["Quotation", "Company", "Building", "Amount", "Valid until", "Status"],
    searchPlaceholder: "Search quote, client or building…",
    actionLabel: "New quotation",
    actionHref: "/quotations/new",
    statusOptions: ["Draft", "Sent", "Accepted", "Rejected", "Expired"],
    rows: [
      { id: "q1", values: ["QT-2026-0216", "SKD Wood Works", "Meridian Towers", "₹ 8,42,600", "18 Dec 2026", "Sent"], status: "Sent" },
      { id: "q2", values: ["QT-2026-0215", "SVI Wood & Marbles", "The Arbour", "₹ 12,18,400", "16 Dec 2026", "Accepted"], status: "Accepted" },
      { id: "q3", values: ["QT-2026-0214", "Vishwakarma Industries", "Cedar Heights", "₹ 4,75,200", "14 Dec 2026", "Draft"], status: "Draft" },
      { id: "q4", values: ["QT-2026-0213", "Vishwakarma Furniture", "Palm Grove Residences", "₹ 6,30,000", "12 Dec 2026", "Sent"], status: "Sent" },
    ],
  },
  employees: {
    title: "Employees & access",
    description: "Review team membership, company access and operational responsibilities.",
    eyebrow: "People",
    columns: ["Employee", "Role", "Company access", "Assigned buildings", "Status"],
    searchPlaceholder: "Search names, roles or companies…",
    actionLabel: "Add employee",
    rows: [
      { id: "e1", values: ["Ananya Mehta", "Owner", "All companies", "—", "Active"], status: "Active" },
      { id: "e2", values: ["Mahesh Patil", "Factory Supervisor", "Vishwakarma Industries", "Cedar Heights", "Active"], status: "Active" },
      { id: "e3", values: ["Rohit Desai", "Building Handler", "SKD Wood Works", "Meridian Towers, Olive Court", "Active"], status: "Active" },
      { id: "e4", values: ["Priya Joshi", "Accountant", "All companies", "—", "Active"], status: "Active" },
      { id: "e5", values: ["Sanjay Kulkarni", "Admin", "Vishwakarma Industries", "—", "Active"], status: "Active" },
    ],
  },
  reports: {
    title: "Reports",
    description: "Operational snapshots across stock, dispatch performance and material fulfilment.",
    eyebrow: "Insights",
    columns: ["Report", "Coverage", "Last generated", "Format", "Availability"],
    searchPlaceholder: "Search reports…",
    rows: [
      { id: "r1", values: ["Factory stock summary", "All factories", "06 Dec 2026 · 09:40", "CSV / PDF", "Ready"], status: "Ready" },
      { id: "r2", values: ["Building material fulfilment", "24 active buildings", "06 Dec 2026 · 09:35", "CSV / PDF", "Ready"], status: "Ready" },
      { id: "r3", values: ["Delivery challan register", "01–06 Dec 2026", "06 Dec 2026 · 09:30", "CSV / PDF", "Ready"], status: "Ready" },
      { id: "r4", values: ["Company-wise quotations", "All companies", "05 Dec 2026 · 18:00", "CSV / PDF", "Ready"], status: "Ready" },
    ],
  },
  settings: {
    title: "Settings",
    description: "Configure group preferences, business defaults and notification rules.",
    eyebrow: "Workspace",
    columns: ["Preference", "Description", "Current setting", "Availability"],
    searchPlaceholder: "Search settings…",
    rows: [
      { id: "s1", values: ["Group profile", "Registered group details and business identity", "Vishwakarma Group", "Manage"], status: "Manage" },
      { id: "s2", values: ["Product catalogue", "Shared product and SKU definitions", "142 active products", "Manage"], status: "Manage" },
      { id: "s3", values: ["Company pricing", "Company-specific product rate cards", "5 price lists", "Manage"], status: "Manage" },
      { id: "s4", values: ["Notification preferences", "Updates for approvals, stock and deliveries", "Email + in-app", "Manage"], status: "Manage" },
      { id: "s5", values: ["Roles & permissions", "Access levels for group team members", "5 roles configured", "Manage"], status: "Manage" },
    ],
  },
  notifications: {
    title: "Notifications",
    description: "Approvals, low-stock alerts and project updates from across your group.",
    eyebrow: "Inbox",
    columns: ["Update", "Related to", "Company", "Received", "Status"],
    searchPlaceholder: "Search notifications…",
    rows: [
      { id: "n1", values: ["DC approval required", "DC-2026-1048 · Cedar Heights", "Vishwakarma Industries", "12 min ago", "Unread"], status: "Unread" },
      { id: "n2", values: ["Stock below reorder threshold", "Modular kitchen carcass · Vasai", "Vishwakarma Furniture", "35 min ago", "Unread"], status: "Unread" },
      { id: "n3", values: ["Partial delivery recorded", "DC-2026-1047 · Meridian Towers", "SKD Wood Works", "1 hr ago", "Read"], status: "Read" },
      { id: "n4", values: ["Building requirement updated", "Cedar Heights · Teak plywood", "Vishwakarma Industries", "2 hr ago", "Read"], status: "Read" },
    ],
  },
};

export function getWorkspacePage(key: keyof typeof workspacePages): WorkspacePageConfig {
  const config = workspacePages[key];
  if (!config) throw new Error(`Unknown workspace page: ${key}`);
  return config;
}
