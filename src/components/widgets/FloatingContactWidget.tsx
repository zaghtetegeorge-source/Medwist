"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { useLocale } from "../providers/LocaleProvider";
import { Icon } from "../ui/Icon";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppLink, buildServiceInquiryMessage } from "@/lib/whatsapp";

type PanelState = "closed" | "menu" | "callback" | "callback-sent";

export function FloatingContactWidget() {
  const { locale, dict } = useLocale();
  const [panel, setPanel] = useState<PanelState>("closed");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const home = `/${locale}`;

  async function submitCallback(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email: "",
          service: "Callback Request",
          source: "floating_widget",
          locale,
        }),
      });
      setPanel("callback-sent");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed bottom-5 end-5 z-50 flex flex-col items-end gap-3">
      {panel === "menu" && (
        <div className="flex w-64 flex-col gap-2 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl shadow-slate-900/15">
          <a
            href={buildWhatsAppLink(buildServiceInquiryMessage(dict.meta.siteName, locale))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-950 hover:bg-emerald-50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500 text-white">
              <Icon name="MessageCircle" className="h-4 w-4" />
            </span>
            {dict.widget.whatsapp}
          </a>
          <a
            href={`tel:${siteConfig.phoneE164}`}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-950 hover:bg-brand-50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-white">
              <Icon name="Phone" className="h-4 w-4" />
            </span>
            {dict.widget.callNow}
          </a>
          <Link
            href={`${home}/contact`}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-950 hover:bg-brand-50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-950 text-white">
              <Icon name="CalendarCheck" className="h-4 w-4" />
            </span>
            {dict.widget.bookConsultation}
          </Link>
          <button
            type="button"
            onClick={() => setPanel("callback")}
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm font-semibold text-brand-950 hover:bg-brand-50"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500 text-white">
              <Icon name="PhoneIncoming" className="h-4 w-4" />
            </span>
            {dict.widget.requestCallback}
          </button>
        </div>
      )}

      {panel === "callback" && (
        <form
          onSubmit={submitCallback}
          className="flex w-72 flex-col gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-900/15"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-brand-950">
              {dict.widget.requestCallback}
            </p>
            <button type="button" onClick={() => setPanel("menu")} aria-label={dict.common.close}>
              <Icon name="X" className="h-4 w-4 text-slate-400" />
            </button>
          </div>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={dict.forms.namePlaceholder}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={dict.forms.phonePlaceholder}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-brand-500"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
          >
            {submitting ? dict.common.sending : dict.common.submit}
          </button>
        </form>
      )}

      {panel === "callback-sent" && (
        <div className="w-72 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-900/15">
          <p className="text-sm font-semibold text-brand-950">
            {dict.common.successTitle}
          </p>
          <p className="mt-1 text-sm text-slate-600">{dict.common.successMessage}</p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setPanel(panel === "closed" ? "menu" : "closed")}
        className={clsx(
          "flex h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-brand-900/30 transition-transform hover:scale-105",
          panel === "closed" ? "bg-brand-600 text-white" : "bg-brand-950 text-white",
        )}
        aria-label={dict.widget.whatsapp}
      >
        <Icon name={panel === "closed" ? "MessageCircle" : "X"} className="h-6 w-6" />
      </button>
    </div>
  );
}
