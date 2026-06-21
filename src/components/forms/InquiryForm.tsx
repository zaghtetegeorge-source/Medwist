"use client";

import { useState } from "react";
import { useLocale } from "../providers/LocaleProvider";
import { Icon } from "../ui/Icon";

export type InquiryExtraField =
  | "preferredCountry"
  | "desiredProgram"
  | "educationLevel"
  | "examType"
  | "preferredDate";

interface InquiryFormProps {
  serviceName: string;
  extraFields?: InquiryExtraField[];
  submitLabel?: string;
  source?: string;
}

export function InquiryForm({
  serviceName,
  extraFields = [],
  submitLabel,
  source = "inquiry_form",
}: InquiryFormProps) {
  const { locale, dict } = useLocale();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({
    name: "",
    phone: "",
    email: "",
    country: "",
    message: "",
  });

  function update(key: string, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);

    const extraLines = extraFields
      .map((field) => {
        const value = form[field];
        if (!value) return null;
        return `${dict.forms[field]}: ${value}`;
      })
      .filter(Boolean);

    const fullMessage = [...extraLines, form.message].filter(Boolean).join("\n");

    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          phone: form.phone,
          email: form.email,
          country: form.country,
          message: fullMessage,
          service: serviceName,
          source,
          locale,
        }),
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
          <Icon name="Check" className="h-6 w-6" />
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
          onChange={(e) => update("name", e.target.value)}
          placeholder={dict.forms.namePlaceholder}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <input
          required
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          placeholder={dict.forms.phonePlaceholder}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          placeholder={dict.forms.emailPlaceholder}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        <input
          value={form.country}
          onChange={(e) => update("country", e.target.value)}
          placeholder={dict.forms.country}
          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
        />
        {extraFields.map((field) =>
          field === "preferredDate" ? (
            <input
              key={field}
              type="date"
              value={form[field] || ""}
              onChange={(e) => update(field, e.target.value)}
              placeholder={dict.forms[field]}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-600 outline-none focus:border-brand-500"
            />
          ) : (
            <input
              key={field}
              value={form[field] || ""}
              onChange={(e) => update(field, e.target.value)}
              placeholder={dict.forms[field]}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
            />
          ),
        )}
      </div>
      <textarea
        value={form.message}
        onChange={(e) => update("message", e.target.value)}
        placeholder={dict.forms.messagePlaceholder}
        rows={4}
        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-500"
      />
      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:opacity-60"
      >
        {submitting ? dict.common.sending : submitLabel || dict.common.inquireNow}
      </button>
    </form>
  );
}
