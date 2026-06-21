import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { countries, getCountryBySlug } from "@/content/countries";
import { locales } from "@/lib/i18n/config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    countries.map((country) => ({ locale, country: country.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; country: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, country: countrySlug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const country = getCountryBySlug(countrySlug);
  if (!country) return {};
  return {
    title: `${t(country.name, locale)} — Study Abroad`,
    description: t(country.heroSubtitle, locale),
  };
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ locale: string; country: string }>;
}) {
  const { locale: rawLocale, country: countrySlug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const country = getCountryBySlug(countrySlug);

  if (!country) notFound();

  const brochureMessage =
    locale === "ar"
      ? `مرحباً، أرغب بالحصول على كتيب الدراسة في ${t(country.name, locale)}.`
      : `Hello, I would like to request the study brochure for ${t(country.name, locale)}.`;

  return (
    <>
      <PageHero
        eyebrow={dict.nav.studyAbroad}
        title={`${country.flagEmoji}  ${t(country.name, locale)}`}
        subtitle={t(country.heroSubtitle, locale)}
      >
        <div className="mt-6 flex justify-center">
          <Button
            href={buildWhatsAppLink(brochureMessage)}
            variant="white"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="Download" className="h-4 w-4" />
            {dict.common.downloadBrochure}
          </Button>
        </div>
      </PageHero>

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-2xl font-bold text-brand-950">{dict.common.learnMore}</h2>
              <p className="mt-3 text-slate-600">{t(country.overview, locale)}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-950">
                {dict.forms.desiredProgram}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {country.popularPrograms.map((program) => (
                  <Badge key={program.en} variant="outline">
                    {t(program, locale)}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-950">
                {locale === "ar" ? "الجامعات الشريكة" : "Partner Universities"}
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {country.universities.map((u) => (
                  <li
                    key={u}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-brand-950"
                  >
                    <Icon name="Landmark" className="h-4 w-4 shrink-0 text-brand-500" />
                    {u}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-950">
                {locale === "ar" ? "متطلبات القبول" : "Admission Requirements"}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {country.admissionRequirements.map((req) => (
                  <li key={req.en} className="flex items-start gap-2.5 text-slate-600">
                    <Icon name="CheckCircle2" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                    {t(req, locale)}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-950">
                {locale === "ar" ? "إرشاد التأشيرة" : "Visa Guidance"}
              </h2>
              <p className="mt-3 text-slate-600">{t(country.visaGuidance, locale)}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-brand-950">
                {locale === "ar" ? "خطوات التقديم" : "Application Process"}
              </h2>
              <ol className="mt-4 space-y-4">
                {country.applicationSteps.map((step, i) => (
                  <li key={step.en} className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="text-slate-600">{t(step, locale)}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div>
            <Card className="sticky top-24">
              <SectionHeading
                align="start"
                title={dict.common.inquireNow}
                subtitle={t(country.name, locale)}
              />
              <div className="mt-6">
                <InquiryForm
                  serviceName={`${dict.nav.studyAbroad} — ${t(country.name, locale)}`}
                  extraFields={["preferredCountry", "desiredProgram", "educationLevel"]}
                  source={`study_abroad_${country.slug}`}
                />
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
