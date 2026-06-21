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
    title: dict.pages.universityAdmissions.title,
    description: dict.pages.universityAdmissions.subtitle,
  };
}

const steps: { icon: string; title: LocalizedText; description: LocalizedText }[] = [
  {
    icon: "ClipboardList",
    title: { en: "Profile Assessment", ar: "تقييم الملف" },
    description: {
      en: "We review your academic record, goals and budget to shortlist realistic options.",
      ar: "نراجع سجلك الأكاديمي وأهدافك وميزانيتك لاختيار قائمة واقعية من الخيارات.",
    },
  },
  {
    icon: "Search",
    title: { en: "University & Program Selection", ar: "اختيار الجامعة والبرنامج" },
    description: {
      en: "Our advisors recommend universities and programs that genuinely match your profile.",
      ar: "يرشّح مستشارونا جامعات وبرامج تناسب ملفك الشخصي بشكل حقيقي.",
    },
  },
  {
    icon: "FileText",
    title: { en: "Document Preparation", ar: "تحضير المستندات" },
    description: {
      en: "We help prepare transcripts, statements of purpose and recommendation letters.",
      ar: "نساعدك في تحضير السجلات الأكاديمية وبيان الغرض من الدراسة وخطابات التوصية.",
    },
  },
  {
    icon: "Send",
    title: { en: "Application Submission", ar: "تقديم الطلب" },
    description: {
      en: "We submit your applications and track each one until a decision is received.",
      ar: "نقدّم طلباتك ونتابع كل واحد منها حتى الحصول على القرار.",
    },
  },
  {
    icon: "Award",
    title: { en: "Offer & Enrolment", ar: "العرض والتسجيل" },
    description: {
      en: "We guide you through offer comparison, acceptance and enrolment confirmation.",
      ar: "نرشدك في مقارنة العروض وقبولها وتأكيد التسجيل.",
    },
  },
];

const documents: LocalizedText[] = [
  { en: "Academic transcripts and certificates", ar: "السجلات والشهادات الأكاديمية" },
  { en: "Valid passport copy", ar: "نسخة من جواز السفر ساري المفعول" },
  { en: "English proficiency test results", ar: "نتائج اختبار كفاءة اللغة الإنجليزية" },
  { en: "Statement of purpose / personal statement", ar: "بيان الغرض من الدراسة / البيان الشخصي" },
  { en: "Letters of recommendation", ar: "خطابات توصية" },
  { en: "Proof of financial support", ar: "إثبات القدرة المالية" },
];

export default async function UniversityAdmissionsPage({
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
        title={dict.pages.universityAdmissions.title}
        subtitle={dict.pages.universityAdmissions.subtitle}
      />

      <Section className="bg-white">
        <SectionHeading
          eyebrow={dict.nav.universityAdmissions}
          title={locale === "ar" ? "كيف نساعدك" : "How We Help You"}
          subtitle={
            locale === "ar"
              ? "إرشاد متخصص في كل خطوة من رحلة التقديم الجامعي."
              : "Expert guidance through every step of your university application journey."
          }
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <Card key={step.title.en} className="text-center">
              <span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                {i + 1}
              </span>
              <span className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon name={step.icon} className="h-5 w-5" />
              </span>
              <h3 className="text-sm font-bold text-brand-950">{t(step.title, locale)}</h3>
              <p className="mt-2 text-xs text-slate-600">{t(step.description, locale)}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-brand-950">
              {locale === "ar" ? "المستندات المطلوبة" : "Documents You'll Need"}
            </h2>
            <ul className="mt-5 space-y-3">
              {documents.map((doc) => (
                <li key={doc.en} className="flex items-start gap-2.5 text-slate-600">
                  <Icon name="CheckCircle2" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
                  {t(doc, locale)}
                </li>
              ))}
            </ul>
          </div>
          <Card>
            <SectionHeading
              align="start"
              title={dict.common.applyNow}
              subtitle={dict.pages.universityAdmissions.subtitle}
            />
            <div className="mt-6">
              <InquiryForm
                serviceName={dict.nav.universityAdmissions}
                extraFields={["preferredCountry", "desiredProgram", "educationLevel"]}
                source="university_admissions"
                submitLabel={dict.common.applyNow}
              />
            </div>
          </Card>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
