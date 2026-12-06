"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight, Bell, Boxes, Building2, ChevronDown, Command, FileBarChart2,
  FileText, LayoutDashboard, Menu, Search, Settings, ShieldCheck, Truck, Users, X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { companies } from "@/features/companies/data/companies";
import { useCompanyContext } from "@/features/companies/context/company-context";
import type { CompanyFilter } from "@/features/companies/types";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Companies & Factories", href: "/companies", icon: Building2 },
  { label: "Inventory", href: "/inventory", icon: Boxes },
  { label: "Clients & Buildings", href: "/clients", icon: Users },
  { label: "Delivery Challans", href: "/delivery-challans", icon: Truck },
  { label: "Quotations", href: "/quotations", icon: FileText },
  { label: "Notifications", href: "/notifications", icon: Bell },
  { label: "Reports", href: "/reports", icon: FileBarChart2 },
  { label: "Employees & Access", href: "/employees", icon: ShieldCheck },
  { label: "Settings", href: "/settings", icon: Settings },
];

const pageTitles: Record<string, string> = {
  dashboard: "Overview",
  companies: "Companies & Factories",
  inventory: "Inventory",
  movements: "Stock movements",
  clients: "Clients & Buildings",
  buildings: "Buildings",
  "delivery-challans": "Delivery Challans",
  new: "New document",
  quotations: "Quotations",
  employees: "Employees & Access",
  reports: "Reports",
  settings: "Settings",
  notifications: "Notifications",
};

const searchItems = [
  { label: "DC-2026-1048 · Cedar Heights, Thane", category: "Delivery challan", href: "/delivery-challans/dc-1048" },
  { label: "DC-2026-1047 · Meridian Towers, Mumbai", category: "Delivery challan", href: "/delivery-challans/dc-1047" },
  { label: "Cedar Heights", category: "Building · Thane", href: "/buildings/b1" },
  { label: "Meridian Towers", category: "Building · Mumbai", href: "/buildings/b2" },
  { label: "Factory inventory", category: "Stock control", href: "/inventory" },
  { label: "Companies & factories", category: "Organisation", href: "/companies" },
  { label: "Quotations", category: "Sales", href: "/quotations" },
];

function getBreadcrumbs(pathname: string) {
  return pathname.split("/").filter(Boolean).map((segment) => {
    const label = pageTitles[segment] ?? (segment.startsWith("[") ? "Details" : segment);
    return label.replace(/-/g, " ");
  });
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { companyId, setCompanyId } = useCompanyContext();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [headerProfileOpen, setHeaderProfileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const breadcrumbs = getBreadcrumbs(pathname);
  const searchResults = search.trim()
    ? searchItems.filter((item) => `${item.label} ${item.category}`.toLowerCase().includes(search.trim().toLowerCase())).slice(0, 5)
    : [];

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f6f8] text-slate-900">
      {sidebarOpen && <button aria-label="Close navigation" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[72px] items-center justify-between border-b border-slate-100 px-5">
          <Link href="/dashboard" className="flex items-center gap-3" aria-label="Vishwakarma Group home">
            <span className="brand-mark"><span>V</span><span className="brand-mark-cut" /></span>
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold tracking-[-0.02em] text-slate-900">Vishwakarma Group</span>
              <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.12em] text-slate-400">Operations platform</span>
            </span>
          </Link>
          <button className="rounded-md p-1 text-slate-400 hover:bg-slate-100 lg:hidden" aria-label="Close navigation" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>
        <div className="px-3 pt-5">
          <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-slate-400">Workspace</p>
          <nav aria-label="Main navigation" className="space-y-0.5">
            {navigation.map(({ label, href, icon: Icon }) => {
              const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setSidebarOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`nav-link ${active ? "nav-link-active" : ""}`}
                >
                  <Icon size={17} strokeWidth={active ? 2 : 1.8} />
                  <span>{label}</span>
                  {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#416a96]" />}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto px-4 pb-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700"><Command size={14} className="text-slate-400" /> Need a hand?</div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">Your operations team is here to help.</p>
            <button className="mt-2 flex items-center gap-1 text-[11px] font-medium text-[#426a94] hover:text-[#294b70]">Contact support <ArrowUpRight size={12} /></button>
          </div>
          <div className="mt-4 flex items-center gap-2.5 border-t border-slate-200 pt-4">
            <div className="avatar avatar-user">AM</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">Ananya Mehta</p>
              <p className="mt-0.5 text-[10px] text-slate-500">Group owner</p>
            </div>
            <button aria-label="Open profile menu" onClick={() => setProfileOpen(!profileOpen)} className="rounded-md p-1 text-slate-400 hover:bg-slate-100"><ChevronDown size={15} /></button>
            {profileOpen && <div className="absolute bottom-[76px] left-4 w-[216px] rounded-lg border border-slate-200 bg-white p-2 shadow-lg"><p className="px-2 py-1.5 text-xs font-semibold">Ananya Mehta</p><p className="px-2 pb-1.5 text-[11px] text-slate-500">ananya@vishwakarmagroup.in</p><Link className="block rounded-md px-2 py-2 text-xs text-slate-600 hover:bg-slate-50" href="/settings" onClick={() => setProfileOpen(false)}>Account settings</Link></div>}
          </div>
        </div>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center gap-3 border-b border-slate-200/90 bg-white/95 px-4 backdrop-blur md:px-7">
          <Button variant="ghost" size="icon" className="-ml-2 lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={19} /></Button>
          <div className="hidden min-w-0 flex-1 items-center gap-2 text-xs sm:flex">
            <span className="text-slate-400">Workspace</span><span className="text-slate-300">/</span>
            {breadcrumbs.map((item, index) => <span key={`${item}-${index}`} className={index === breadcrumbs.length - 1 ? "truncate font-medium text-slate-700" : "truncate text-slate-400"}>{item}{index < breadcrumbs.length - 1 && <span className="ml-2 text-slate-300">/</span>}</span>)}
          </div>
          <div className="ml-auto flex items-center gap-2.5 sm:ml-0">
            <div className="relative hidden w-[210px] md:block">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input ref={searchInputRef} aria-label="Search the workspace" value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => { if (event.key === "Escape") setSearch(""); if (event.key === "Enter" && searchResults[0]) { router.push(searchResults[0].href); setSearch(""); } }} placeholder="Search anything..." className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-10 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-300 focus:bg-white focus:ring-2 focus:ring-slate-100" />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-white px-1 text-[9px] text-slate-400">⌘ K</kbd>
              {search.trim() && <div className="absolute left-0 right-0 top-[43px] z-50 overflow-hidden rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg">
                {searchResults.length ? searchResults.map((item) => <Link key={item.href} href={item.href} onClick={() => setSearch("")} className="block rounded-md px-2.5 py-2 hover:bg-slate-50"><span className="block truncate text-[11px] font-medium text-slate-700">{item.label}</span><span className="mt-0.5 block text-[9px] text-slate-400">{item.category}</span></Link>)
                  : <p className="px-2.5 py-3 text-[11px] text-slate-500">No matching records in this preview.</p>}
              </div>}
            </div>
            <label className="relative">
              <span className="sr-only">Select company</span>
              <select aria-label="Select company" value={companyId} onChange={(event) => { const selected = event.target.value; const company = companies.find((item) => item.id === selected); if (selected === "all") setCompanyId("all"); else if (company) setCompanyId(company.id); else throw new Error(`Unknown company: ${selected}`); }} className="h-9 max-w-[174px] appearance-none rounded-lg border border-slate-200 bg-white py-0 pl-3 pr-8 text-xs font-medium text-slate-700 outline-none hover:bg-slate-50 focus:ring-2 focus:ring-slate-200 sm:max-w-[205px]">
                <option value="all">All companies</option>
                {companies.map((company) => <option key={company.id} value={company.id}>{company.name}</option>)}
              </select>
              <ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            </label>
            <Link href="/notifications" aria-label="Notifications, 4 unread" className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50">
              <Bell size={17} strokeWidth={1.8} /><span aria-hidden="true" className="absolute -right-1 -top-1 flex h-[15px] min-w-[15px] items-center justify-center rounded-full border border-white bg-[#426a94] px-1 text-[8px] font-semibold leading-none text-white">4</span>
            </Link>
            <div className="hidden h-8 w-px bg-slate-200 sm:block" />
            <div className="relative hidden sm:block">
              <button onClick={() => setHeaderProfileOpen(!headerProfileOpen)} className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-1.5 hover:bg-slate-50" aria-label="Open profile menu">
                <span className="avatar avatar-user h-7 w-7 text-[10px]">AM</span><span className="hidden text-xs font-medium text-slate-700 xl:block">Ananya Mehta</span><ChevronDown size={13} className="text-slate-400" />
              </button>
              {headerProfileOpen && <div className="absolute right-0 top-[42px] z-50 w-[216px] rounded-lg border border-slate-200 bg-white p-2 shadow-lg"><p className="px-2 py-1.5 text-xs font-semibold">Ananya Mehta</p><p className="px-2 pb-1.5 text-[11px] text-slate-500">ananya@vishwakarmagroup.in</p><Link className="block rounded-md px-2 py-2 text-xs text-slate-600 hover:bg-slate-50" href="/settings" onClick={() => setHeaderProfileOpen(false)}>Account settings</Link></div>}
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-7">{children}</main>
      </div>
    </div>
  );
}
