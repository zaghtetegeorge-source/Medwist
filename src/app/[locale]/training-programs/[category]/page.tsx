import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { trainingCategories, getTrainingCategoryBySlug } from "@/content/trainingCategories";
import { locales } from "@/lib/i18n/config";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    trainingCategories.map((category) => ({ locale, category: category.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, category: categorySlug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const category = getTrainingCategoryBySlug(categorySlug);
  if (!category) return {};
  return {
    title: `${t(category.name, locale)} Training`,
    description: t(category.description, locale),
  };
}

export default async function TrainingCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale: rawLocale, category: categorySlug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const category = getTrainingCategoryBySlug(categorySlug);

  if (!category) notFound();

  return (
    <>
      <PageHero
        eyebrow={dict.nav.trainingPrograms}
        title={t(category.name, locale)}
        subtitle={t(category.description, locale)}
      />

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-brand-950">
              {locale === "ar" ? "الدورات المتاحة" : "Available Courses"}
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {category.courses.map((course) => (
                <div
                  key={course.en}
                  className="flex items-center gap-2.5 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-brand-950"
                >
                  <Icon name="BookOpenCheck" className="h-4 w-4 shrink-0 text-brand-600" />
                  {t(course, locale)}
                </div>
              ))}
            </div>
          </div>

          <Card className="self-start">
            <SectionHeading
              align="start"
              title={dict.common.registerNow}
              subtitle={t(category.name, locale)}
            />
            <div className="mt-6">
              <InquiryForm
                serviceName={`${dict.nav.trainingPrograms} — ${t(category.name, locale)}`}
                source={`training_${category.slug}`}
                submitLabel={dict.common.registerNow}
              />
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
