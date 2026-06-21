"use client";

import { useState } from "react";
import type { Lead } from "@/lib/db";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/lead-status";

const statusStyles: Record<string, string> = {
  NEW: "bg-blue-50 text-blue-700",
  CONTACTED: "bg-amber-50 text-amber-700",
  INTERESTED: "bg-purple-50 text-purple-700",
  REGISTERED: "bg-emerald-50 text-emerald-700",
  CLOSED: "bg-slate-100 text-slate-500",
};

export function LeadsTable({ leads }: { leads: Lead[] }) {
  const [rows, setRows] = useState(leads);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function updateStatus(id: string, status: LeadStatus) {
    setUpdatingId(id);
    try {
      await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      setRows((prev) => prev.map((row) => (row.id === id ? { ...row, status } : row)));
    } finally {
      setUpdatingId(null);
    }
  }

  if (rows.length === 0) {
    return <p className="text-sm text-slate-500">No records yet.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[800px] text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Service</th>
            <th className="px-4 py-3">Source</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((lead) => (
            <tr key={lead.id} className="border-b border-slate-100 last:border-0">
              <td className="px-4 py-3 font-medium text-brand-950">{lead.name}</td>
              <td className="px-4 py-3 text-slate-600">
                <div>{lead.phone}</div>
                <div className="text-xs text-slate-400">{lead.email}</div>
              </td>
              <td className="px-4 py-3 text-slate-600">{lead.service || "—"}</td>
              <td className="px-4 py-3 text-slate-600">{lead.source || "—"}</td>
              <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                {new Date(lead.createdAt).toLocaleDateString()}
              </td>
              <td className="px-4 py-3">
                <select
                  value={lead.status}
                  disabled={updatingId === lead.id}
                  onChange={(e) => updateStatus(lead.id, e.target.value as LeadStatus)}
                  className={`rounded-full border-0 px-2.5 py-1 text-xs font-semibold outline-none ${statusStyles[lead.status]}`}
                >
                  {LEAD_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
