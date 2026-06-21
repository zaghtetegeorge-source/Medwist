"use client";

import { useState } from "react";
import type { Booking } from "@/lib/db";
import { LEAD_STATUSES, type LeadStatus } from "@/lib/lead-status";

const statusStyles: Record<string, string> = {
  NEW: "bg-blue-50 text-blue-700",
  CONTACTED: "bg-amber-50 text-amber-700",
  INTERESTED: "bg-purple-50 text-purple-700",
  REGISTERED: "bg-emerald-50 text-emerald-700",
  CLOSED: "bg-slate-100 text-slate-500",
};

export function BookingsTable({ bookings }: { bookings: Booking[] }) {
  const [rows, setRows] = useState(bookings);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  async function updateStatus(id: string, status: LeadStatus) {
    setUpdatingId(id);
    try {
      await fetch("/api/admin/bookings", {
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
            <th className="px-4 py-3">Date / Time</th>
            <th className="px-4 py-3">Notes</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((booking) => (
            <tr key={booking.id} className="border-b border-slate-100 last:border-0">
              <td className="px-4 py-3 font-medium text-brand-950">{booking.name}</td>
              <td className="px-4 py-3 text-slate-600">
                <div>{booking.phone}</div>
                <div className="text-xs text-slate-400">{booking.email}</div>
              </td>
              <td className="px-4 py-3 text-slate-600">{booking.service}</td>
              <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                {booking.date} {booking.time}
              </td>
              <td className="px-4 py-3 max-w-[200px] truncate text-slate-600">{booking.notes || "—"}</td>
              <td className="px-4 py-3">
                <select
                  value={booking.status}
                  disabled={updatingId === booking.id}
                  onChange={(e) => updateStatus(booking.id, e.target.value as LeadStatus)}
                  className={`rounded-full border-0 px-2.5 py-1 text-xs font-semibold outline-none ${statusStyles[booking.status]}`}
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
