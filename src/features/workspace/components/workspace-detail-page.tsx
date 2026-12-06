import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock3, FileText, MapPin, Package, Truck } from "lucide-react";
import type { WorkspacePageConfig } from "@/features/workspace/data/pages";
import { Card } from "@/components/ui/card";

export function WorkspaceDetailPage({ id, section, config }: { id: string; section: "buildings" | "delivery-challans" | "quotations"; config: WorkspacePageConfig }) {
  const record = config.rows.find((row) => row.id === id);
  const title = record?.values[0] ?? (section === "buildings" ? "Building details" : section === "delivery-challans" ? "Challan details" : "Quotation details");
  const values = record?.values ?? [];
  const label = section === "buildings" ? "Building" : section === "delivery-challans" ? "Delivery challan" : "Quotation";
  const icon = section === "buildings" ? MapPin : section === "delivery-challans" ? Truck : FileText;
  const Icon = icon;

  return <div className="space-y-5">
    <div><Link href={`/${section}`} className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 hover:text-slate-800"><ArrowLeft size={13} />Back to {config.title.toLowerCase()}</Link>
      <div className="flex items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500"><Icon size={18} /></span><div><div className="text-[10px] font-medium uppercase tracking-[0.11em] text-slate-400">{label}</div><h1 className="mt-1 text-[24px] font-semibold tracking-[-0.045em] text-slate-900">{title}</h1><p className="mt-1 text-xs text-slate-500">{values[1] ?? `Record ${id}`} <span className="px-1 text-slate-300">·</span> Prototype record</p></div></div>
    </div>
    <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
      <Card className="p-5">
        <h2 className="text-sm font-semibold text-slate-800">Record overview</h2><p className="mt-1 text-[11px] text-slate-500">Key details for this {label.toLowerCase()}.</p>
        <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">{config.columns.map((column, index) => <div key={column} className="border-b border-slate-100 pb-3"><dt className="text-[10px] font-medium uppercase tracking-wider text-slate-400">{column}</dt><dd className="mt-1.5 text-xs font-medium text-slate-700">{values[index] ?? "Not specified"}</dd></div>)}</dl>
      </Card>
      <div className="space-y-4">
        <Card className="p-5"><h2 className="text-sm font-semibold text-slate-800">Activity</h2><div className="mt-4 flex gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-50 text-slate-500"><Clock3 size={15} /></span><div><p className="text-[11px] font-medium text-slate-700">Record created</p><p className="mt-1 text-[10px] text-slate-400">Activity history will be available when connected to your operations API.</p></div></div></Card>
        <Card className="border-dashed bg-slate-50/50 p-5"><div className="flex gap-3"><Package size={16} className="mt-0.5 shrink-0 text-slate-400" /><div><h2 className="text-xs font-semibold text-slate-700">{section === "buildings" ? "Material requirements" : section === "delivery-challans" ? "Delivery receipts" : "Quotation line items"}</h2><p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">Detailed records are not connected in this prototype. Your FastAPI service can supply this view when integrated.</p></div></div></Card>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-[10px] text-slate-500"><CheckCircle2 size={14} className="text-emerald-600" />Showing representative mock data</div>
      </div>
    </div>
  </div>;
}
