"use client";

import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Boxes, Building2, CheckCircle2,
  ChevronDown, CircleAlert, Clock3, FileCheck2, PackageCheck, Search, Truck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useCompanyContext } from "@/features/companies/context/company-context";
import { companies } from "@/features/companies/data/companies";
import { useDashboardData } from "@/features/dashboard/hooks/use-dashboard-data";
import type { DeliveryChallan, DeliveryStatus, InventoryItem, PendingAction } from "@/features/dashboard/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const formatNumber = new Intl.NumberFormat("en-IN");
const formatDate = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric" });

function StatusBadge({ status }: { status: DeliveryStatus }) {
  const styles: Record<DeliveryStatus, string> = {
    Dispatched: "border-blue-200 bg-blue-50 text-blue-700",
    "In Transit": "border-indigo-200 bg-indigo-50 text-indigo-700",
    "Partially Received": "border-amber-200 bg-amber-50 text-amber-700",
    Received: "border-emerald-200 bg-emerald-50 text-emerald-700",
    Draft: "border-slate-200 bg-slate-50 text-slate-600",
    Cancelled: "border-rose-200 bg-rose-50 text-rose-700",
  };
  return <Badge className={styles[status]}><span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />{status}</Badge>;
}

function MetricCard({ label, value, note, icon: Icon, href }: {
  label: string; value: number; note: string; icon: typeof Building2; href: string;
}) {
  return (
    <Link href={href} className="group">
      <Card className="h-full p-4 transition-shadow hover:shadow-md sm:p-[18px]">
        <div className="flex items-start justify-between">
          <span className="text-[12px] font-medium text-slate-500">{label}</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 group-hover:border-slate-300"><Icon size={16} strokeWidth={1.8} /></span>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-[27px] font-semibold tracking-[-0.045em] text-slate-900">{formatNumber.format(value)}</span>
          <ArrowUpRight size={14} className="text-slate-300 transition-colors group-hover:text-[#426a94]" />
        </div>
        <p className="mt-1 text-[11px] text-slate-500">{note}</p>
      </Card>
    </Link>
  );
}

function DeliveryOverview({ counts }: { counts: { dispatched: number; inTransit: number; partiallyReceived: number; received: number } }) {
  const metrics = [
    { label: "Dispatched", count: counts.dispatched, icon: Truck, href: "/delivery-challans?status=Dispatched", color: "text-[#456d96]", bg: "bg-blue-50" },
    { label: "In transit", count: counts.inTransit, icon: Boxes, href: "/delivery-challans?status=In%20Transit", color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Partially received", count: counts.partiallyReceived, icon: PackageCheck, href: "/delivery-challans?status=Partially%20Received", color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Received", count: counts.received, icon: CheckCircle2, href: "/delivery-challans?status=Received", color: "text-emerald-700", bg: "bg-emerald-50" },
  ];
  return (
    <Card className="p-5">
      <div className="mb-5 flex items-center justify-between">
        <div><h2 className="text-[14px] font-semibold text-slate-800">Delivery overview</h2><p className="mt-1 text-[11px] text-slate-500">Challan status across active projects</p></div>
        <Link href="/delivery-challans" className="hidden items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-800 sm:flex">All challans <ArrowRight size={13} /></Link>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map(({ label, count, icon: Icon, href, color, bg }) => (
          <Link href={href} key={label} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3 transition-colors hover:border-slate-200 hover:bg-slate-50/60">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${bg} ${color}`}><Icon size={17} strokeWidth={1.8} /></span>
            <span className="min-w-0"><span className="block text-lg font-semibold leading-5 tracking-tight text-slate-800">{formatNumber.format(count)}</span><span className="mt-1 block truncate text-[10px] font-medium text-slate-500 sm:text-[11px]">{label}</span></span>
          </Link>
        ))}
      </div>
    </Card>
  );
}

function InventoryOverview({ items }: { items: InventoryItem[] }) {
  const lowStock = items.filter((item) => item.physical - item.reserved < item.reorderAt);
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between px-5 pb-3 pt-5">
        <div><h2 className="text-[14px] font-semibold text-slate-800">Factory inventory</h2><p className="mt-1 text-[11px] text-slate-500">Stock position by product and location</p></div>
        <Link href="/inventory" className="flex items-center gap-1 text-[11px] font-medium text-slate-500 hover:text-slate-800">View inventory <ArrowRight size={13} /></Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[590px] text-left">
          <thead><tr className="border-y border-slate-100 bg-slate-50/60 text-[10px] font-medium uppercase tracking-[0.07em] text-slate-400">
            <th className="px-5 py-2.5">Product / factory</th><th className="px-3 py-2.5 text-right">Physical</th><th className="px-3 py-2.5 text-right">Reserved</th><th className="px-3 py-2.5 text-right">Available</th><th className="px-5 py-2.5 text-right">In transit</th>
          </tr></thead>
          <tbody>
            {items.slice(0, 4).map((item) => {
              const available = item.physical - item.reserved;
              const isLow = available < item.reorderAt;
              return <tr key={item.sku} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
                <td className="px-5 py-3"><Link href="/inventory" className="group block"><span className="block text-[12px] font-medium text-slate-700 group-hover:text-[#416a96]">{item.product}</span><span className="mt-1 block text-[10px] text-slate-400">{item.factory} <span className="px-0.5">·</span> {item.sku}</span></Link></td>
                <td className="px-3 py-3 text-right text-[11px] tabular-nums text-slate-600">{formatNumber.format(item.physical)} <span className="text-slate-400">{item.unit}</span></td>
                <td className="px-3 py-3 text-right text-[11px] tabular-nums text-slate-500">{formatNumber.format(item.reserved)}</td>
                <td className="px-3 py-3 text-right"><span className={`text-[11px] font-semibold tabular-nums ${isLow ? "text-amber-700" : "text-slate-700"}`}>{formatNumber.format(available)}</span>{isLow && <span className="ml-1.5 inline-flex align-middle text-amber-600" title="Below reorder threshold"><CircleAlert size={12} /></span>}</td>
                <td className="px-5 py-3 text-right text-[11px] tabular-nums text-slate-500">{formatNumber.format(item.inTransit)}</td>
              </tr>;
            })}
            {items.length === 0 && <tr><td colSpan={5} className="px-5 py-8 text-center text-xs text-slate-500">No inventory records for this company.</td></tr>}
          </tbody>
        </table>
      </div>
      {lowStock.length > 0 && <Link href="/inventory?stock=low" className="flex items-center gap-2 border-t border-slate-100 bg-amber-50/50 px-5 py-2.5 text-[11px] text-amber-800 hover:bg-amber-50"><CircleAlert size={13} />{lowStock.length} item{lowStock.length === 1 ? "" : "s"} below reorder threshold <ArrowRight size={12} className="ml-auto" /></Link>}
    </Card>
  );
}

function PendingActions({ actions }: { actions: PendingAction[] }) {
  const iconFor = { approval: FileCheck2, stock: CircleAlert, building: Building2 };
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between"><div><h2 className="text-[14px] font-semibold text-slate-800">Pending actions</h2><p className="mt-1 text-[11px] text-slate-500">Items that need your attention</p></div><span className="flex h-7 min-w-7 items-center justify-center rounded-full bg-slate-100 px-2 text-[11px] font-semibold text-slate-600">{actions.reduce((total, action) => total + action.count, 0)}</span></div>
      <div className="mt-3 divide-y divide-slate-100">
        {actions.map((action) => {
          const Icon = iconFor[action.icon];
          return <Link key={action.id} href={action.href} className="group flex items-center gap-3 py-3 first:pt-1 last:pb-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500 group-hover:bg-slate-100"><Icon size={15} strokeWidth={1.8} /></span>
            <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium text-slate-700 group-hover:text-slate-900">{action.label}</span><span className="mt-1 block truncate text-[10px] text-slate-400">{action.detail}</span></span>
            <span className="text-sm font-semibold tabular-nums text-slate-700">{action.count}</span><ArrowRight size={13} className="text-slate-300 group-hover:text-slate-600" />
          </Link>;
        })}
      </div>
    </Card>
  );
}

function RecentActivity({ items }: { items: { id: string; title: string; detail: string; time: string; initials: string }[] }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between"><div><h2 className="text-[14px] font-semibold text-slate-800">Recent activity</h2><p className="mt-1 text-[11px] text-slate-500">Latest updates across your group</p></div><Clock3 size={15} className="text-slate-400" /></div>
      <div className="mt-4 space-y-4">
        {items.map((item) => <div key={item.id} className="flex gap-2.5">
          <span className="avatar h-7 w-7 shrink-0 bg-slate-100 text-[9px] text-slate-600">{item.initials}</span>
          <div className="min-w-0 flex-1"><p className="text-[11px] font-medium text-slate-700">{item.title}</p><p className="mt-0.5 text-[10px] leading-relaxed text-slate-500">{item.detail}</p><p className="mt-1 text-[9px] text-slate-400">{item.time}</p></div>
        </div>)}
      </div>
    </Card>
  );
}

function RecentChallans({ deliveries }: { deliveries: DeliveryChallan[] }) {
  const [query, setQuery] = useState("");
  const [newestFirst, setNewestFirst] = useState(true);
  const filtered = useMemo(() => deliveries
    .filter((item) => `${item.number} ${item.company} ${item.factory} ${item.building} ${item.status}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => newestFirst ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date))
    .slice(0, 6), [deliveries, newestFirst, query]);
  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className="text-[14px] font-semibold text-slate-800">Recent delivery challans</h2><p className="mt-1 text-[11px] text-slate-500">Latest dispatches across the group</p></div>
        <div className="flex items-center gap-2">
          <label className="relative flex-1 sm:w-[190px] sm:flex-none"><Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search delivery challans" placeholder="Search challans..." className="h-8 w-full rounded-md border border-slate-200 bg-white pl-8 pr-2 text-[11px] outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-100" /></label>
          <Button variant="outline" size="sm" onClick={() => setNewestFirst(!newestFirst)} aria-label={`Sort by date, currently ${newestFirst ? "newest first" : "oldest first"}`}><ArrowDown size={13} className={newestFirst ? "" : "rotate-180"} />Date</Button>
          <Link href="/delivery-challans" className="hidden items-center gap-1 whitespace-nowrap text-[11px] font-medium text-slate-500 hover:text-slate-800 sm:flex">View all <ArrowRight size={13} /></Link>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead><tr className="border-y border-slate-100 bg-slate-50/60 text-[10px] font-medium uppercase tracking-[0.07em] text-slate-400">
            <th className="px-5 py-2.5">DC number</th><th className="px-3 py-2.5">Company / factory</th><th className="px-3 py-2.5">Destination building</th><th className="px-3 py-2.5">Date</th><th className="px-5 py-2.5">Status</th>
          </tr></thead>
          <tbody>
            {filtered.map((item) => {
              const company = companies.find((entry) => entry.id === item.companyId);
              return <tr key={item.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/60">
                <td className="px-5 py-3"><Link href={`/delivery-challans/${item.id}`} className="text-[11px] font-semibold text-[#426a94] hover:text-[#294b70]">{item.number}</Link></td>
                <td className="px-3 py-3"><div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-md text-[8px] font-semibold text-white" style={{ backgroundColor: company?.accent ?? "#64748b" }}>{company?.shortName}</span><span><span className="block max-w-[165px] truncate text-[11px] font-medium text-slate-700">{item.company}</span><span className="mt-0.5 block text-[10px] text-slate-400">{item.factory}</span></span></div></td>
                <td className="px-3 py-3 text-[11px] text-slate-600">{item.building}</td>
                <td className="px-3 py-3 whitespace-nowrap text-[11px] text-slate-500">{formatDate.format(new Date(`${item.date}T12:00:00`))}</td>
                <td className="px-5 py-3"><StatusBadge status={item.status} /></td>
              </tr>;
            })}
            {filtered.length === 0 && <tr><td colSpan={5} className="px-5 py-10 text-center"><div className="text-xs font-medium text-slate-600">No challans match your search</div><div className="mt-1 text-[11px] text-slate-400">Try a different DC number, building or status.</div></td></tr>}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-slate-100 px-5 py-2.5"><span className="text-[10px] text-slate-400">Showing {filtered.length} of {deliveries.length} recent challans</span><Link href="/delivery-challans" className="flex items-center gap-1 text-[10px] font-medium text-slate-500 hover:text-slate-800 sm:hidden">View all <ArrowRight size={12} /></Link></div>
    </Card>
  );
}

export function DashboardPage() {
  const [range, setRange] = useState("30");
  const { companyId } = useCompanyContext();
  const { data, isLoading, isError, refetch } = useDashboardData(companyId, Number(range));
  const selectedCompany = companies.find((company) => company.id === companyId);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /><span className="text-[10px] font-medium uppercase tracking-[0.11em] text-slate-400">Operations dashboard</span></div>
          <h1 className="mt-1.5 text-[25px] font-semibold tracking-[-0.045em] text-slate-900">Group Overview</h1>
          <p className="mt-1 text-[12px] text-slate-500">{selectedCompany ? `Operational snapshot for ${selectedCompany.name}` : "A real-time snapshot of your group’s operations"}</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="relative"><span className="sr-only">Select dashboard date range</span><select value={range} onChange={(event) => setRange(event.target.value)} className="h-9 appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-9 text-[11px] font-medium text-slate-700 outline-none hover:bg-slate-50 focus:ring-2 focus:ring-slate-200"><option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option></select><ChevronDown size={13} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400" /></label>
          <Button variant="outline" size="default" onClick={() => void refetch()}><Clock3 size={14} />Refresh</Button>
        </div>
      </div>

      {isLoading && <Card className="flex min-h-[280px] items-center justify-center"><div role="status" className="flex items-center gap-2 text-sm text-slate-500"><span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />Loading group overview…</div></Card>}
      {isError && <Card className="flex min-h-[240px] flex-col items-center justify-center px-6 text-center"><CircleAlert size={20} className="text-rose-500" /><h2 className="mt-3 text-sm font-semibold text-slate-800">Couldn’t load the group overview</h2><p className="mt-1 text-xs text-slate-500">Please check your connection and try again.</p><Button variant="outline" className="mt-4" onClick={() => void refetch()}>Try again</Button></Card>}
      {data && <>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <MetricCard label="Total companies" value={data.summary.totalCompanies} note={selectedCompany ? "Selected company" : "Across the group"} icon={Building2} href="/companies" />
          <MetricCard label="Total factories" value={data.summary.totalFactories} note="Across active operations" icon={Boxes} href="/companies" />
          <MetricCard label="Active buildings" value={data.summary.activeBuildings} note="With open material requirements" icon={Building2} href="/buildings" />
          <MetricCard label="Pending DC approvals" value={data.summary.pendingApprovals} note="Awaiting review" icon={FileCheck2} href="/delivery-challans?status=Draft" />
        </div>
        <DeliveryOverview counts={data.deliveryCounts} />
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(310px,0.9fr)]">
          <InventoryOverview items={data.inventory} />
          <PendingActions actions={data.actions} />
        </div>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.7fr)_minmax(310px,0.9fr)]">
          <RecentChallans deliveries={data.deliveries} />
          <RecentActivity items={data.activity} />
        </div>
        <p className="flex items-center justify-center gap-1.5 pb-1 text-[10px] text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />Mock data updated just now <span className="mx-1 text-slate-300">·</span> Date range filters recent challans</p>
      </>}
    </div>
  );
}
