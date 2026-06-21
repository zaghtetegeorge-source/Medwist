"use client";

import { useEffect, useState } from "react";
import { useLocale } from "../providers/LocaleProvider";
import { Icon } from "../ui/Icon";
import { t } from "@/lib/i18n/config";
import { services } from "@/content/services";

const STORAGE_KEY = "midwest_popup_dismissed";

export function LeadPopup() {
  const { locale, dict } = useLocale();
  const [visible, setVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    country: "",
    message: "",
  });

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  function dismiss() {
    setVisible(false);
    sessionStorage.setItem(STORAGE_KEY, "1");
  }

  function toggleService(name: string) {
    setSelectedServices((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          service: selectedServices.join(", "),
          source: "lead_popup",
          locale,
        }),
      });
      setSubmitted(true);
      sessionStorage.setItem(STORAGE_KEY, "1");
    } finally {
      setSubmitting(false);
    }
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-950/60 px-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={dismiss}
          aria-label={dict.common.close}
          className="absolute end-4 top-4 text-slate-400 hover:text-slate-600"
        >
          <Icon name="X" className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <Icon name="Check" className="h-7 w-7" />
            </span>
            <h3 className="text-xl font-bold text-brand-950">
              {dict.common.successTitle}
            </h3>
            <p className="mt-2 text-slate-600">{dict.common.successMessage}</p>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-bold text-brand-950">{dict.popup.title}</h3>
            <p className="mt-1.5 text-sm text-slate-600">{dict.popup.subtitle}</p>

            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-600">
                  {dict.popup.selectService}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {services.map((s) => {
                    const label = t(s.name, locale);
                    const checked = selectedServices.includes(label);
                    return (
                      <label
                        key={s.slug}
                        className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors ${
                          checked
                            ? "border-brand-500 bg-brand-50 text-brand-700"
                            : "border-slate-200 text-slate-600"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleService(label)}
                          className="h-3.5 w-3.5 accent-brand-600"
                        />
                        {label}
                      </label>
                    );
                  })}
                </div>
              </div>

              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={dict.forms.fullName}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder={dict.forms.phonePlaceholder}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={dict.forms.emailPlaceholder}
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
                />
              </div>
              <input
                value={form.country}
                onChange={(e) => setForm({ ...form, country: e.target.value })}
                placeholder={dict.forms.country}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={dict.forms.messagePlaceholder}
                rows={2}
                className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500"
              />

              <button
                type="submit"
                disabled={submitting}
                className="mt-1 w-full rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
              >
                {submitting ? dict.common.sending : dict.popup.button}
              </button>
              <p className="text-center text-xs text-slate-400">{dict.popup.disclaimer}</p>
              <button
                type="button"
                onClick={dismiss}
                className="text-center text-xs font-medium text-slate-400 hover:text-slate-600"
              >
                {dict.popup.maybeLater}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
