import type { Metadata } from "next";
import { isLocale, t, type Locale, type LocalizedText } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { FinalCTA } from "@/components/home/FinalCTA";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.pages.studentServices.title,
    description: dict.pages.studentServices.subtitle,
  };
}

const services: { icon: string; title: LocalizedText; description: LocalizedText }[] = [
  {
    icon: "Stamp",
    title: { en: "Visa Guidance", ar: "إرشاد التأشيرات" },
    description: {
      en: "Step-by-step support preparing and submitting your student visa application.",
      ar: "دعم تفصيلي في تحضير وتقديم طلب تأشيرة الطالب.",
    },
  },
  {
    icon: "Home",
    title: { en: "Accommodation Assistance", ar: "مساعدة السكن" },
    description: {
      en: "Help finding student housing, from on-campus residences to private accommodation.",
      ar: "مساعدة في إيجاد سكن مناسب للطلاب، من السكن الجامعي إلى السكن الخاص.",
    },
  },
  {
    icon: "Plane",
    title: { en: "Travel & Airport Pickup", ar: "السفر واستقبال المطار" },
    description: {
      en: "Flight booking guidance and arrival coordination so you land prepared and supported.",
      ar: "إرشاد في حجز الطيران وتنسيق الوصول لتبدأ رحلتك بثقة ودعم كامل.",
    },
  },
  {
    icon: "PartyPopper",
    title: { en: "Pre-Departure Orientation", ar: "توجيه ما قبل السفر" },
    description: {
      en: "Briefing sessions covering culture, academics and daily life at your destination.",
      ar: "جلسات توجيهية تغطي الثقافة والحياة الأكاديمية واليومية في وجهتك.",
    },
  },
  {
    icon: "HeartPulse",
    title: { en: "Health Insurance Guidance", ar: "إرشاد التأمين الصحي" },
    description: {
      en: "Help understanding and arranging the health insurance required at your institution.",
      ar: "مساعدة في فهم وترتيب التأمين الصحي المطلوب في مؤسستك.",
    },
  },
  {
    icon: "LifeBuoy",
    title: { en: "Ongoing On-Campus Support", ar: "دعم مستمر خلال الدراسة" },
    description: {
      en: "A point of contact you can reach throughout your studies for any issue that comes up.",
      ar: "جهة تواصل يمكنك الرجوع إليها طوال فترة دراستك لأي مستجد يواجهك.",
    },
  },
];

export default async function StudentServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero
        title={dict.pages.studentServices.title}
        subtitle={dict.pages.studentServices.subtitle}
      />

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading
              align="start"
              eyebrow={dict.nav.studentServices}
              title={locale === "ar" ? "دعم شامل في كل خطوة" : "Complete Support, Every Step of the Way"}
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {services.map((service) => (
                <Card key={service.title.en}>
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={service.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="text-base font-bold text-brand-950">{t(service.title, locale)}</h3>
                  <p className="mt-2 text-sm text-slate-600">{t(service.description, locale)}</p>
                </Card>
              ))}
            </div>
          </div>

          <Card className="self-start sticky top-24">
            <SectionHeading
              align="start"
              title={dict.common.inquireNow}
              subtitle={dict.nav.studentServices}
            />
            <div className="mt-6">
              <InquiryForm
                serviceName={dict.nav.studentServices}
                extraFields={["preferredCountry", "preferredDate"]}
                source="student_services"
              />
            </div>
          </Card>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
