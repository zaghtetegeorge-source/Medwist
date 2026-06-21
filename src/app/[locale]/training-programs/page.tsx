import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { FinalCTA } from "@/components/home/FinalCTA";
import { trainingCategories } from "@/content/trainingCategories";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.pages.trainingPrograms.title,
    description: dict.pages.trainingPrograms.subtitle,
  };
}

export default async function TrainingProgramsPage({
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
        title={dict.pages.trainingPrograms.title}
        subtitle={dict.pages.trainingPrograms.subtitle}
      />
      <Section className="bg-white">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainingCategories.map((category) => (
            <Link key={category.slug} href={`${home}/training-programs/${category.slug}`}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Icon name={category.icon} className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-bold text-brand-950">{t(category.name, locale)}</h3>
                <p className="mt-2 text-sm text-slate-600">{t(category.description, locale)}</p>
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
