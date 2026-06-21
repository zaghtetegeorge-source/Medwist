"use client";

import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/config";
import { useLocale } from "../providers/LocaleProvider";

function stripLocale(pathname: string, current: Locale): string {
  const prefix = `/${current}`;
  if (pathname === prefix) return "/";
  if (pathname.startsWith(`${prefix}/`)) return pathname.slice(prefix.length);
  return pathname;
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale } = useLocale();
  const pathname = usePathname() || "/";
  const rest = stripLocale(pathname, locale);

  return (
    <div className={className}>
      {locales.map((loc, index) => {
        const href = `/${loc}${rest === "/" ? "" : rest}`;
        const isActive = loc === locale;
        return (
          <span key={loc}>
            {index > 0 && <span className="mx-1.5 text-slate-300">/</span>}
            <a
              href={href}
              onClick={() => {
                document.cookie = `NEXT_LOCALE=${loc};path=/;max-age=31536000`;
              }}
              className={
                isActive
                  ? "font-bold text-brand-700"
                  : "text-slate-500 hover:text-brand-700"
              }
            >
              {loc.toUpperCase()}
            </a>
          </span>
        );
      })}
    </div>
  );
}
