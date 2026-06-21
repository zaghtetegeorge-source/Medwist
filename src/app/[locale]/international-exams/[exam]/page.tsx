import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { exams, getExamBySlug } from "@/content/exams";
import { locales } from "@/lib/i18n/config";

export function generateStaticParams() {
  return locales.flatMap((locale) => exams.map((exam) => ({ locale, exam: exam.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; exam: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, exam: examSlug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const exam = getExamBySlug(examSlug);
  if (!exam) return {};
  return {
    title: t(exam.fullName, locale),
    description: t(exam.description, locale),
  };
}

export default async function ExamPage({
  params,
}: {
  params: Promise<{ locale: string; exam: string }>;
}) {
  const { locale: rawLocale, exam: examSlug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const exam = getExamBySlug(examSlug);

  if (!exam) notFound();

  return (
    <>
      <PageHero
        eyebrow={dict.nav.internationalExams}
        title={t(exam.fullName, locale)}
        subtitle={t(exam.description, locale)}
      />

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <Card>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name="ListChecks" className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-brand-950">
                  {locale === "ar" ? "تنسيق الاختبار" : "Exam Format"}
                </h2>
              </div>
              <p className="mt-3 text-slate-600">{t(exam.format, locale)}</p>
            </Card>
            <Card>
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name="Users" className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-brand-950">
                  {locale === "ar" ? "الأنسب لمن" : "Best For"}
                </h2>
              </div>
              <p className="mt-3 text-slate-600">{t(exam.bestFor, locale)}</p>
            </Card>
          </div>

          <Card className="self-start">
            <SectionHeading
              align="start"
              title={dict.common.registerNow}
              subtitle={t(exam.name, locale)}
            />
            <div className="mt-6">
              <InquiryForm
                serviceName={t(exam.name, locale)}
                extraFields={["examType", "preferredDate"]}
                source={`exam_${exam.slug}`}
                submitLabel={dict.common.registerNow}
              />
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
