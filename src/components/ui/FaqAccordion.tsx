"use client";

import { useState } from "react";
import clsx from "clsx";
import { Icon } from "./Icon";
import { useLocale } from "../providers/LocaleProvider";
import { t } from "@/lib/i18n/config";
import type { FaqItem } from "@/content/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const { locale } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start sm:px-6"
              aria-expanded={isOpen}
            >
              <span className="font-semibold text-brand-950">
                {t(item.question, locale)}
              </span>
              <Icon
                name="ChevronDown"
                className={clsx(
                  "h-5 w-5 shrink-0 text-brand-600 transition-transform duration-200",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-slate-600 sm:px-6">
                {t(item.answer, locale)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
