import type { Metadata } from "next";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { cambridgeExams } from "@/content/cambridgeExams";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.pages.cambridge.title,
    description: dict.pages.cambridge.subtitle,
  };
}

export default async function CambridgePage({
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
        eyebrow={locale === "ar" ? "مركز معتمد لاختبارات كامبردج" : "Authorised Cambridge Exam Centre"}
        title={dict.pages.cambridge.title}
        subtitle={dict.pages.cambridge.subtitle}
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
        <div className="grid gap-6 sm:grid-cols-2">
          {cambridgeExams.map((exam) => (
            <Card key={exam.slug} className="flex flex-col border-cambridge-100">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cambridge-700 text-white">
                <Icon name="BadgeCheck" className="h-6 w-6" />
              </span>
              <h3 className="text-lg font-bold text-brand-950">{t(exam.name, locale)}</h3>
              <p className="mt-2 flex-1 text-sm text-slate-600">{t(exam.tagline, locale)}</p>
              <Button
                href={`${home}/cambridge/${exam.slug}`}
                variant="outline"
                className="mt-5 self-start border-cambridge-500 text-cambridge-700 hover:bg-cambridge-100"
              >
                {dict.common.learnMore}
              </Button>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
