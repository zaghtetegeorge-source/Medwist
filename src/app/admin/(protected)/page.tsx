import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { getDashboardStats, listLeads, listBookings } from "@/lib/db";

const statusStyles: Record<string, string> = {
  NEW: "bg-blue-50 text-blue-700",
  CONTACTED: "bg-amber-50 text-amber-700",
  INTERESTED: "bg-purple-50 text-purple-700",
  REGISTERED: "bg-emerald-50 text-emerald-700",
  CLOSED: "bg-slate-100 text-slate-500",
};

export default function AdminDashboardPage() {
  const stats = getDashboardStats();
  const recentLeads = listLeads().slice(0, 5);
  const recentBookings = listBookings().slice(0, 5);

  const cards = [
    { label: "Total Leads", value: stats.totalLeads, icon: "Users" },
    { label: "Total Bookings", value: stats.totalBookings, icon: "CalendarCheck" },
    { label: "New This Week", value: stats.newThisWeek, icon: "TrendingUp" },
    { label: "Registered", value: stats.registered, icon: "Award" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-brand-950">Dashboard</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">{card.label}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                <Icon name={card.icon} className="h-4.5 w-4.5" />
              </span>
            </div>
            <p className="mt-3 text-3xl font-bold text-brand-950">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-brand-950">Recent Leads</h2>
            <Link href="/admin/leads" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-2">
            {recentLeads.length === 0 && <p className="text-sm text-slate-500">No records yet.</p>}
            {recentLeads.map((lead) => (
              <div key={lead.id} className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2.5">
                <div>
                  <p className="text-sm font-semibold text-brand-950">{lead.name}</p>
                  <p className="text-xs text-slate-500">{lead.service || lead.source || "—"}</p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[lead.status]}`}>
                  {lead.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-brand-950">Recent Bookings</h2>
            <Link href="/admin/bookings" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
              View all
            </Link>
          </div>
          <div className="mt-4 space-y-2">
            {recentBookings.length === 0 && <p className="text-sm text-slate-500">No records yet.</p>}
            {recentBookings.map((booking) => (
              <div key={booking.id} className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2.5">
                <div>
                  <p className="text-sm font-semibold text-brand-950">{booking.name}</p>
                  <p className="text-xs text-slate-500">
                    {booking.service} · {booking.date} {booking.time}
                  </p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${statusStyles[booking.status]}`}>
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
