"use client";

import Link from "next/link";
import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { t } from "@/lib/i18n/config";
import { services } from "@/content/services";

export function ServicesOverview() {
  const { locale, dict } = useLocale();
  const home = `/${locale}`;

  return (
    <Section className="bg-slate-50">
      <SectionHeading
        title={dict.home.services.title}
        subtitle={dict.home.services.subtitle}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <Card key={service.slug} className="flex flex-col">
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
              <Icon name={service.icon} className="h-6 w-6" />
            </span>
            <h3 className="text-lg font-bold text-brand-950">{t(service.name, locale)}</h3>
            <p className="mt-2 flex-1 text-sm text-slate-600">
              {t(service.shortDescription, locale)}
            </p>
            <Link
              href={`${home}${service.href}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              {dict.common.learnMore}
              <Icon name="ArrowRight" className="h-3.5 w-3.5 rtl-flip" />
            </Link>
          </Card>
        ))}
      </div>
    </Section>
  );
}
