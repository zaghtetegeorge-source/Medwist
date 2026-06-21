"use client";

import Link from "next/link";
import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { t } from "@/lib/i18n/config";
import { countries } from "@/content/countries";

export function FeaturedPrograms() {
  const { locale, dict } = useLocale();
  const home = `/${locale}`;

  return (
    <Section className="bg-white">
      <SectionHeading
        title={dict.home.featuredPrograms.title}
        subtitle={dict.home.featuredPrograms.subtitle}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => (
          <Link key={country.slug} href={`${home}/study-abroad/${country.slug}`}>
            <Card className="h-full transition-shadow hover:shadow-md">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{country.flagEmoji}</span>
                <Badge variant="outline">{t(country.name, locale)}</Badge>
              </div>
              <h3 className="mt-4 text-lg font-bold text-brand-950">
                {t(country.popularPrograms[0], locale)}
              </h3>
              <p className="mt-2 text-sm text-slate-600">{t(country.heroSubtitle, locale)}</p>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}
