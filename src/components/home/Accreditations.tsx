"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { t } from "@/lib/i18n/config";
import { accreditations } from "@/content/accreditations";

export function Accreditations() {
  const { locale, dict } = useLocale();

  return (
    <Section className="bg-white">
      <SectionHeading
        title={dict.home.accreditations.title}
        subtitle={dict.home.accreditations.subtitle}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {accreditations.map((item) => (
          <Card key={item.name} className="text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon name={item.icon} className="h-6 w-6" />
            </span>
            <h3 className="font-bold text-brand-950">{item.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{t(item.description, locale)}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
