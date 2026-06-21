"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Section } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { countries } from "@/content/countries";

export function PartnerUniversities() {
  const { dict } = useLocale();
  const universities = Array.from(
    new Set(countries.flatMap((c) => c.universities)),
  );

  return (
    <Section className="bg-white">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-serif text-5xl font-bold text-brand-600 sm:text-6xl">
          {universities.length}+
        </p>
        <h2 className="mt-2 font-serif text-2xl font-bold text-brand-950 sm:text-3xl">
          {dict.home.partners.title}
        </h2>
        <p className="mt-3 text-slate-600">{dict.home.partners.subtitle}</p>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {universities.map((name) => (
          <div
            key={name}
            className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-4 py-4 text-sm font-semibold text-slate-600 ring-1 ring-slate-100 transition-colors hover:bg-white hover:text-brand-700 hover:ring-brand-200"
          >
            <Icon name="Landmark" className="h-4 w-4 shrink-0 text-brand-400" />
            <span className="line-clamp-2">{name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
