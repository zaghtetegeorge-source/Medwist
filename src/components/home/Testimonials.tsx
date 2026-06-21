"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { t } from "@/lib/i18n/config";
import { testimonials } from "@/content/testimonials";

export function Testimonials() {
  const { locale, dict } = useLocale();

  return (
    <Section className="bg-white">
      <SectionHeading
        title={dict.home.testimonials.title}
        subtitle={dict.home.testimonials.subtitle}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((item) => (
          <Card key={item.name} className="flex flex-col">
            <div className="flex gap-0.5 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  className="h-4 w-4"
                  fill={i < item.rating ? "currentColor" : "none"}
                />
              ))}
            </div>
            <p className="mt-3 flex-1 text-sm text-slate-600">&ldquo;{t(item.quote, locale)}&rdquo;</p>
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="font-bold text-brand-950">{item.name}</p>
              <p className="text-sm text-slate-500">{t(item.role, locale)}</p>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
