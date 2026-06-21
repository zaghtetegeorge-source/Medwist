"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { Icon } from "@/components/ui/Icon";

const links = [
  { href: "/admin", label: "Dashboard", icon: "LayoutDashboard" },
  { href: "/admin/leads", label: "Leads", icon: "Users" },
  { href: "/admin/bookings", label: "Bookings", icon: "CalendarCheck" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="flex w-full shrink-0 flex-row gap-1 border-b border-slate-200 bg-white px-4 py-3 sm:w-60 sm:flex-col sm:border-b-0 sm:border-r sm:px-3 sm:py-6">
      <div className="mb-4 hidden items-center gap-2 px-2 sm:flex">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
          <Icon name="ShieldCheck" className="h-5 w-5" />
        </span>
        <span className="font-bold text-brand-950">Midwest Admin</span>
      </div>
      <nav className="flex flex-1 flex-row gap-1 sm:flex-col">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={clsx(
                "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-50",
              )}
            >
              <Icon name={link.icon} className="h-4 w-4" />
              <span className="hidden sm:inline">{link.label}</span>
            </Link>
          );
        })}
      </nav>
      <button
        type="button"
        onClick={handleLogout}
        className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 sm:mt-auto"
      >
        <Icon name="LogOut" className="h-4 w-4" />
        <span className="hidden sm:inline">Logout</span>
      </button>
    </aside>
  );
}
