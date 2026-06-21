"use client";

import { useState } from "react";
import { useLocale } from "../providers/LocaleProvider";
import { Icon } from "../ui/Icon";
import { t } from "@/lib/i18n/config";
import { services } from "@/content/services";

export function BookingForm() {
  const { locale, dict } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-6 text-center">
        <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <Icon name="CalendarCheck" className="h-6 w-6" />
        </span>
        <h3 className="text-lg font-bold text-brand-950">{dict.common.successTitle}</h3>
        <p className="mt-1 text-sm text-slate-600">{dict.common.successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder={dict.forms.namePlaceholder}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <input
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          placeholder={dict.forms.phonePlaceholder}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder={dict.forms.emailPlaceholder}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <select
          required
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-brand-500"
        >
          <option value="">{dict.forms.selectOption}</option>
          {services.map((s) => (
            <option key={s.slug} value={t(s.name, locale)}>
              {t(s.name, locale)}
            </option>
          ))}
        </select>
        <input
          required
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-brand-500"
        />
        <input
          required
          type="time"
          value={form.time}
          onChange={(e) => setForm({ ...form, time: e.target.value })}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-brand-500"
        />
      </div>
      <textarea
        value={form.notes}
        onChange={(e) => setForm({ ...form, notes: e.target.value })}
        placeholder={dict.forms.notes}
        rows={3}
        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
      />
      <button
        type="submit"
        disabled={submitting}
        className="flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
      >
        <Icon name="CalendarCheck" className="h-4 w-4" />
        {submitting ? dict.common.sending : dict.booking.button}
      </button>
    </form>
  );
}
