"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { t } from "@/lib/i18n/config";
import { testimonials } from "@/content/testimonials";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  const { locale, dict } = useLocale();

  return (
    <Section className="bg-gradient-to-br from-brand-700 to-brand-900">
      <SectionHeading
        title={dict.home.testimonials.title}
        subtitle={dict.home.testimonials.subtitle}
        light
      />
      <div className="carousel-track mt-12 flex gap-5 overflow-x-auto pb-4">
        {testimonials.map((item, i) => (
          <div
            key={item.name}
            className={`carousel-card flex w-[280px] shrink-0 flex-col rounded-2xl p-6 sm:w-[320px] ${
              i % 2 === 0 ? "bg-brand-50" : "bg-white"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                {initials(item.name)}
              </span>
              <div>
                <p className="font-bold text-brand-950">{item.name}</p>
                <p className="text-xs text-slate-500">{t(item.role, locale)}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Icon
                  key={idx}
                  name="Star"
                  className="h-4 w-4"
                  fill={idx < item.rating ? "currentColor" : "none"}
                />
              ))}
            </div>
            <p className="mt-3 flex-1 font-serif text-base leading-relaxed text-slate-700">
              &ldquo;{t(item.quote, locale)}&rdquo;
            </p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button href={`/${locale}/contact`} variant="white" size="lg">
          {dict.common.getFreeConsultation}
        </Button>
      </div>
    </Section>
  );
}
