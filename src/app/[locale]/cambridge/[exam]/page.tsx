import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { cambridgeExams, getCambridgeExamBySlug } from "@/content/cambridgeExams";
import { locales } from "@/lib/i18n/config";

export function generateStaticParams() {
  return locales.flatMap((locale) => cambridgeExams.map((exam) => ({ locale, exam: exam.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; exam: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, exam: examSlug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const exam = getCambridgeExamBySlug(examSlug);
  if (!exam) return {};
  return {
    title: t(exam.name, locale),
    description: t(exam.tagline, locale),
  };
}

export default async function CambridgeExamPage({
  params,
}: {
  params: Promise<{ locale: string; exam: string }>;
}) {
  const { locale: rawLocale, exam: examSlug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const exam = getCambridgeExamBySlug(examSlug);

  if (!exam) notFound();

  return (
    <>
      <PageHero
        eyebrow={t(exam.shortName, locale)}
        title={t(exam.name, locale)}
        subtitle={t(exam.tagline, locale)}
        cambridge
      >
        <div className="mt-6 flex justify-center">
          <Badge variant="white">
            <Icon name="BadgeCheck" className="h-3.5 w-3.5" />
            Cambridge Assessment English
          </Badge>
        </div>
      </PageHero>

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <Card className="border-cambridge-100">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cambridge-100 text-cambridge-700">
                  <Icon name="FileText" className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-brand-950">
                  {locale === "ar" ? "نظرة عامة" : "Overview"}
                </h2>
              </div>
              <p className="mt-3 text-slate-600">{t(exam.overview, locale)}</p>
            </Card>

            <Card className="border-cambridge-100">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cambridge-100 text-cambridge-700">
                  <Icon name="Sparkles" className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-brand-950">
                  {locale === "ar" ? "أبرز المزايا" : "Key Benefits"}
                </h2>
              </div>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {exam.benefits.map((benefit, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-2.5 rounded-lg border border-cambridge-100 bg-cambridge-100/40 px-4 py-3 text-sm font-medium text-brand-950"
                  >
                    <Icon name="CheckCircle2" className="mt-0.5 h-4 w-4 shrink-0 text-cambridge-700" />
                    {t(benefit, locale)}
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="border-cambridge-100">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cambridge-100 text-cambridge-700">
                  <Icon name="ListChecks" className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-brand-950">
                  {locale === "ar" ? "هيكل الاختبار" : "Exam Structure"}
                </h2>
              </div>
              <div className="mt-4 space-y-3">
                {exam.examStructure.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-cambridge-100 px-4 py-3"
                  >
                    <p className="font-semibold text-brand-950">{t(item.skill, locale)}</p>
                    <p className="mt-1 text-sm text-slate-600">{t(item.description, locale)}</p>
                  </div>
                ))}
              </div>
            </Card>

            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="border-cambridge-100">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cambridge-100 text-cambridge-700">
                    <Icon name="BarChart3" className="h-5 w-5" />
                  </span>
                  <h2 className="text-lg font-bold text-brand-950">
                    {locale === "ar" ? "النتائج" : "Results"}
                  </h2>
                </div>
                <p className="mt-3 text-sm text-slate-600">{t(exam.results, locale)}</p>
              </Card>
              <Card className="border-cambridge-100">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cambridge-100 text-cambridge-700">
                    <Icon name="Award" className="h-5 w-5" />
                  </span>
                  <h2 className="text-lg font-bold text-brand-950">
                    {locale === "ar" ? "الشهادة" : "Certification"}
                  </h2>
                </div>
                <p className="mt-3 text-sm text-slate-600">{t(exam.certification, locale)}</p>
              </Card>
            </div>

            <Card className="border-cambridge-100">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cambridge-100 text-cambridge-700">
                  <Icon name="ClipboardList" className="h-5 w-5" />
                </span>
                <h2 className="text-xl font-bold text-brand-950">
                  {locale === "ar" ? "خطوات التسجيل" : "Registration Process"}
                </h2>
              </div>
              <ol className="mt-4 space-y-3">
                {exam.registrationProcess.map((step, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cambridge-700 text-xs font-bold text-white">
                      {index + 1}
                    </span>
                    <p className="mt-0.5 text-sm text-slate-600">{t(step, locale)}</p>
                  </li>
                ))}
              </ol>
            </Card>

            <div>
              <SectionHeading
                align="start"
                title={locale === "ar" ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
              />
              <div className="mt-6">
                <FaqAccordion items={exam.faq} />
              </div>
            </div>
          </div>

          <Card className="self-start border-cambridge-100">
            <SectionHeading
              align="start"
              title={dict.common.registerNow}
              subtitle={t(exam.name, locale)}
            />
            <div className="mt-6">
              <InquiryForm
                serviceName={t(exam.name, locale)}
                extraFields={["examType", "preferredDate"]}
                source={`cambridge_${exam.slug}`}
                submitLabel={dict.common.registerNow}
              />
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
