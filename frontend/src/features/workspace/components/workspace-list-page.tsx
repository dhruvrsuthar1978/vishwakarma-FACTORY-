"use client";

import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowRight, Download, Filter, Plus, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import type { WorkspacePageConfig, WorkspaceRow } from "@/features/workspace/data/pages";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

function rowHref(path: string, row: WorkspaceRow) {
  if (path === "delivery-challans") return `/delivery-challans/${row.id}`;
  if (path === "quotations") return `/quotations/${row.id}`;
  if (path === "buildings") return `/buildings/${row.id}`;
  return undefined;
}

function statusStyle(status?: string) {
  if (!status) return "";
  if (["Received", "Accepted", "Active", "Ready", "On track", "In stock", "Read"].includes(status)) return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (["In Transit", "Dispatched", "Sent"].includes(status)) return "border-blue-200 bg-blue-50 text-blue-700";
  if (["Partially Received", "Outstanding", "Low stock", "Draft", "Unread"].includes(status)) return "border-amber-200 bg-amber-50 text-amber-700";
  if (status === "Rejected" || status === "Expired" || status === "Cancelled") return "border-rose-200 bg-rose-50 text-rose-700";
  return "border-slate-200 bg-slate-50 text-slate-600";
}

export function WorkspaceListPage({ config, path }: { config: WorkspacePageConfig; path: string }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");
  const [newest, setNewest] = useState(true);
  const rows = useMemo(() => config.rows
    .filter((row) => row.values.join(" ").toLowerCase().includes(query.toLowerCase()))
    .filter((row) => status === "All statuses" || row.status === status)
    .slice()
    .sort((a, b) => newest ? b.id.localeCompare(a.id) : a.id.localeCompare(b.id)), [config.rows, newest, query, status]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="text-[10px] font-medium uppercase tracking-[0.11em] text-slate-400">{config.eyebrow}</div>
          <h1 className="mt-1.5 text-[25px] font-semibold tracking-[-0.045em] text-slate-900">{config.title}</h1>
          <p className="mt-1 max-w-2xl text-[12px] leading-relaxed text-slate-500">{config.description}</p>
        </div>
        <div className="flex shrink-0 gap-2">
          {config.actionHref && config.actionLabel ? <Link href={config.actionHref}><Button><Plus size={15} />{config.actionLabel}</Button></Link>
            : config.actionLabel ? <Button variant="outline" title="This action is not available in the prototype"><Plus size={15} />{config.actionLabel}</Button>
              : <Button variant="outline"><Download size={14} />Export</Button>}
        </div>
      </div>
      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-[330px]"><Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label={config.searchPlaceholder.replace("…", "")} placeholder={config.searchPlaceholder} className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-xs outline-none placeholder:text-slate-400 focus:border-slate-300 focus:ring-2 focus:ring-slate-100" /></div>
          <div className="flex items-center gap-2">
            {config.statusOptions && <label className="relative"><span className="sr-only">Filter by status</span><Filter size={13} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><select value={status} onChange={(event) => setStatus(event.target.value)} className="h-8 appearance-none rounded-md border border-slate-200 bg-white pl-8 pr-7 text-[11px] text-slate-600 outline-none focus:ring-2 focus:ring-slate-100"><option>All statuses</option>{config.statusOptions.map((option) => <option key={option}>{option}</option>)}</select></label>}
            <Button variant="outline" size="sm" onClick={() => setNewest(!newest)}><ArrowDown size={13} className={newest ? "" : "rotate-180"} />Sort</Button>
            <Button variant="outline" size="icon" aria-label="More filters"><SlidersHorizontal size={14} /></Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead><tr className="border-b border-slate-100 bg-slate-50/60 text-[10px] font-medium uppercase tracking-[0.065em] text-slate-400">{config.columns.map((column, index) => <th key={column} className={`px-5 py-3 ${index > 2 ? "whitespace-nowrap" : ""}`}>{column}</th>)}</tr></thead>
            <tbody>
              {rows.map((row) => {
                const href = rowHref(path, row);
                return <tr key={row.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
                  {row.values.map((value, index) => <td key={`${row.id}-${index}`} className="px-5 py-3.5">
                    {index === 0 && href ? <Link href={href} className="text-[11px] font-semibold text-[#426a94] hover:text-[#294b70]">{value}</Link>
                      : index === row.values.length - 1 && row.status ? <Badge className={statusStyle(row.status)}><span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />{value}</Badge>
                        : <span className={`${index === 0 ? "font-medium text-slate-700" : "text-slate-600"} text-[11px]`}>{value}</span>}
                  </td>)}
                </tr>;
              })}
              {rows.length === 0 && <tr><td colSpan={config.columns.length} className="px-5 py-14 text-center"><div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-400"><Search size={16} /></div><h2 className="mt-3 text-xs font-semibold text-slate-700">{config.emptyTitle ?? "No matching records"}</h2><p className="mt-1 text-[11px] text-slate-400">Try a different search or adjust your filters.</p></td></tr>}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3 text-[10px] text-slate-400">
          <span>Showing {rows.length} of {config.rows.length} records</span>
          <div className="flex items-center gap-1"><Button variant="outline" size="sm" disabled><ArrowLeft size={12} />Previous</Button><Button variant="outline" size="sm" disabled>Next<ArrowRight size={12} /></Button></div>
        </div>
      </Card>
    </div>
  );
}
