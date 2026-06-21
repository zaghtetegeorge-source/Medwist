"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { countries } from "@/content/countries";

export function PartnerUniversities() {
  const { dict } = useLocale();
  const universities = Array.from(
    new Set(countries.flatMap((c) => c.universities)),
  );

  return (
    <Section className="bg-slate-50">
      <SectionHeading
        title={dict.home.partners.title}
        subtitle={dict.home.partners.subtitle}
      />
      <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {universities.map((name) => (
          <div
            key={name}
            className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-semibold text-brand-950"
          >
            <Icon name="Landmark" className="h-4 w-4 shrink-0 text-brand-500" />
            <span className="line-clamp-2">{name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
