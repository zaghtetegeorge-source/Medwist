import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { FinalCTA } from "@/components/home/FinalCTA";
import { countries } from "@/content/countries";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.pages.studyAbroad.title,
    description: dict.pages.studyAbroad.subtitle,
  };
}

export default async function StudyAbroadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const home = `/${locale}`;

  return (
    <>
      <PageHero
        title={dict.pages.studyAbroad.title}
        subtitle={dict.pages.studyAbroad.subtitle}
      />
      <Section className="bg-white">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {countries.map((country) => (
            <Link key={country.slug} href={`${home}/study-abroad/${country.slug}`}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{country.flagEmoji}</span>
                  <h3 className="text-lg font-bold text-brand-950">
                    {t(country.name, locale)}
                  </h3>
                </div>
                <p className="mt-3 text-sm text-slate-600">{t(country.heroSubtitle, locale)}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600">
                  {dict.common.viewDetails}
                  <Icon name="ArrowRight" className="h-3.5 w-3.5 rtl-flip" />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </Section>
      <FinalCTA />
    </>
  );
}
