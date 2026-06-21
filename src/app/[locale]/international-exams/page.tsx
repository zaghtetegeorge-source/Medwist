import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/home/FinalCTA";
import { exams } from "@/content/exams";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.pages.internationalExams.title,
    description: dict.pages.internationalExams.subtitle,
  };
}

export default async function InternationalExamsPage({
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
        title={dict.pages.internationalExams.title}
        subtitle={dict.pages.internationalExams.subtitle}
      />
      <Section className="bg-white">
        <div className="grid gap-6 sm:grid-cols-2">
          {exams.map((exam) => (
            <Card key={exam.slug} className="flex flex-col">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Icon name={exam.icon} className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-bold text-brand-950">{t(exam.fullName, locale)}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{t(exam.description, locale)}</p>
              <Button href={`${home}/international-exams/${exam.slug}`} variant="outline" className="mt-5 self-start">
                {dict.common.viewDetails}
              </Button>
            </Card>
          ))}
        </div>

        <Card className="mt-8 flex flex-col items-center gap-3 bg-brand-50 text-center sm:flex-row sm:justify-between sm:text-start">
          <div>
            <p className="font-bold text-brand-950">{dict.nav.cambridgeExams}</p>
            <p className="text-sm text-slate-600">{dict.pages.cambridge.subtitle}</p>
          </div>
          <Button href={`${home}/cambridge`} variant="primary">
            {dict.common.learnMore}
          </Button>
        </Card>
      </Section>
      <FinalCTA />
    </>
  );
}
