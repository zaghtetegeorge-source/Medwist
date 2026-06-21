import { listLeads } from "@/lib/db";
import { LeadsTable } from "@/components/admin/LeadsTable";

export default function AdminLeadsPage() {
  const leads = listLeads();

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-950">Leads</h1>
      <p className="mt-1 text-sm text-slate-500">{leads.length} total</p>
      <div className="mt-6">
        <LeadsTable leads={leads} />
      </div>
    </div>
  );
}
