"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, Check, PackagePlus } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { companies } from "@/features/companies/data/companies";
import { factories } from "@/features/companies/data/factories";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const draftSchema = z.object({
  companyId: z.string().min(1, "Choose a company."),
  factory: z.string().min(1, "Choose a dispatching factory."),
  building: z.string().min(1, "Choose a destination building."),
  date: z.string().min(1, "Choose a date."),
});

type DraftValues = z.infer<typeof draftSchema>;

const fieldClass = "mt-1.5 h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-100";

export function DocumentDraftForm({ kind }: { kind: "challan" | "quotation" }) {
  const [validated, setValidated] = useState(false);
  const isChallan = kind === "challan";
  const title = isChallan ? "New delivery challan" : "New quotation";
  const name = isChallan ? "challan" : "quotation";
  const { register, control, handleSubmit, setValue, formState: { errors } } = useForm<DraftValues>({
    resolver: zodResolver(draftSchema),
    defaultValues: { companyId: "", factory: "", building: "", date: "2026-12-06" },
  });
  const selectedCompanyId = useWatch({ control, name: "companyId" });
  const availableFactories = factories.filter((factory) => factory.companyId === selectedCompanyId);

  useEffect(() => {
    setValue("factory", "");
  }, [selectedCompanyId, setValue]);

  function onSubmit() {
    setValidated(true);
  }

  return <div className="space-y-5">
    <div><Link href={isChallan ? "/delivery-challans" : "/quotations"} className="mb-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 hover:text-slate-800"><ArrowLeft size={13} />Back to {isChallan ? "delivery challans" : "quotations"}</Link>
      <div className="text-[10px] font-medium uppercase tracking-[0.11em] text-slate-400">{isChallan ? "Dispatch" : "Sales"}</div><h1 className="mt-1.5 text-[25px] font-semibold tracking-[-0.045em] text-slate-900">{title}</h1><p className="mt-1 text-[12px] text-slate-500">Enter the document details. This prototype does not save or submit records.</p>
    </div>
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Card className="p-5 sm:p-6">
        <div className="border-b border-slate-100 pb-4"><h2 className="text-sm font-semibold text-slate-800">{isChallan ? "Dispatch details" : "Quotation details"}</h2><p className="mt-1 text-[11px] text-slate-500">Choose the company-specific source and destination.</p></div>
        <div className="grid gap-x-5 gap-y-4 pt-5 sm:grid-cols-2">
          <label className="text-[11px] font-medium text-slate-600">Company <span className="text-rose-500">*</span>
            <select {...register("companyId")} className={fieldClass}><option value="">Select a company</option>{companies.map((company) => <option key={company.id} value={company.id}>{company.name}</option>)}</select>{errors.companyId && <span className="mt-1 block text-[10px] text-rose-600">{errors.companyId.message}</span>}
          </label>
          <label className="text-[11px] font-medium text-slate-600">{isChallan ? "Dispatching factory" : "Pricing factory"} <span className="text-rose-500">*</span>
            <select {...register("factory")} disabled={!selectedCompanyId} className={`${fieldClass} disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400`}><option value="">{selectedCompanyId ? "Select a factory" : "Choose a company first"}</option>{availableFactories.map((factory) => <option key={factory.id} value={factory.name}>{factory.name} · {factory.location}</option>)}</select>{errors.factory && <span className="mt-1 block text-[10px] text-rose-600">{errors.factory.message}</span>}
          </label>
          <label className="text-[11px] font-medium text-slate-600">{isChallan ? "Destination building" : "Client building"} <span className="text-rose-500">*</span>
            <select {...register("building")} className={fieldClass}><option value="">Select a building</option><option>Cedar Heights, Thane</option><option>Meridian Towers, Mumbai</option><option>Palm Grove Residences, Pune</option><option>The Arbour, Navi Mumbai</option><option>Northstar Business Park, Mumbai</option></select>{errors.building && <span className="mt-1 block text-[10px] text-rose-600">{errors.building.message}</span>}
          </label>
          <label className="text-[11px] font-medium text-slate-600">{isChallan ? "Dispatch date" : "Quotation date"} <span className="text-rose-500">*</span>
            <input type="date" {...register("date")} className={fieldClass} />{errors.date && <span className="mt-1 block text-[10px] text-rose-600">{errors.date.message}</span>}
          </label>
        </div>
      </Card>
      <Card className="border-dashed p-5 sm:p-6">
        <div className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-slate-500"><PackagePlus size={17} /></span><div><h2 className="text-sm font-semibold text-slate-800">Products and quantities</h2><p className="mt-1 max-w-xl text-[11px] leading-relaxed text-slate-500">Add products from the shared catalogue with company-specific pricing, factory stock availability and requested quantities. Line-item editing is not included in this iteration.</p></div></div>
        <div className="mt-4 rounded-lg border border-slate-100 bg-slate-50/60 px-4 py-6 text-center"><PackagePlus size={17} className="mx-auto text-slate-400" /><p className="mt-2 text-[11px] font-medium text-slate-600">No products added</p><p className="mt-1 text-[10px] text-slate-400">Product selection will be available in a later iteration.</p></div>
      </Card>
      <div className="flex flex-col-reverse items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="max-w-md text-[10px] leading-relaxed text-slate-400">Validation is local only. No {name} is saved, issued, or sent from this prototype.</p>
        <div className="flex gap-2"><Link href={isChallan ? "/delivery-challans" : "/quotations"}><Button type="button" variant="outline">Cancel</Button></Link><Button type="submit">{validated ? <><Check size={14} />Details validated</> : <>Validate details <ArrowRight size={14} /></>}</Button></div>
      </div>
      {validated && <div role="status" className="rounded-lg border border-blue-100 bg-blue-50/70 px-4 py-3 text-[11px] text-blue-800">Details are valid for this preview. Nothing has been saved or submitted.</div>}
    </form>
  </div>;
}
