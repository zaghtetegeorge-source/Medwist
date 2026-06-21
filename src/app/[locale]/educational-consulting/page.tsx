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
    title: dict.pages.educationalConsulting.title,
    description: dict.pages.educationalConsulting.subtitle,
  };
}

const focusAreas: { icon: string; title: LocalizedText; description: LocalizedText }[] = [
  {
    icon: "Compass",
    title: { en: "Career & Academic Path Planning", ar: "تخطيط المسار الأكاديمي والمهني" },
    description: {
      en: "Clarify your goals and map an academic path that aligns with your strengths and ambitions.",
      ar: "حدد أهدافك وارسم مساراً أكاديمياً يتوافق مع نقاط قوتك وتطلعاتك.",
    },
  },
  {
    icon: "ListChecks",
    title: { en: "University & Program Shortlisting", ar: "اختيار الجامعات والبرامج" },
    description: {
      en: "Receive a curated shortlist of universities and programs that genuinely fit your profile and budget.",
      ar: "احصل على قائمة مختارة من الجامعات والبرامج التي تناسب ملفك وميزانيتك بشكل حقيقي.",
    },
  },
  {
    icon: "FileSpreadsheet",
    title: { en: "Application Strategy", ar: "استراتيجية التقديم" },
    description: {
      en: "Build a clear, organised application timeline that maximises your chances of acceptance.",
      ar: "ضع جدولاً زمنياً واضحاً ومنظماً للتقديم يعزز فرص قبولك.",
    },
  },
  {
    icon: "HandCoins",
    title: { en: "Scholarship & Financial Guidance", ar: "إرشاد المنح والدعم المالي" },
    description: {
      en: "Identify scholarship opportunities and understand the true cost of studying at each destination.",
      ar: "تعرّف على فرص المنح وافهم التكلفة الحقيقية للدراسة في كل وجهة.",
    },
  },
  {
    icon: "ClipboardCheck",
    title: { en: "Aptitude & Interest Assessment", ar: "تقييم القدرات والاهتمامات" },
    description: {
      en: "Structured assessments to help you discover the fields and careers best suited to you.",
      ar: "تقييمات منظمة تساعدك على اكتشاف المجالات والمسارات المهنية الأنسب لك.",
    },
  },
  {
    icon: "UserCheck",
    title: { en: "Ongoing Mentorship", ar: "إرشاد مستمر" },
    description: {
      en: "Continued support from your dedicated advisor from first consultation through enrolment.",
      ar: "دعم مستمر من مستشارك الخاص من أول جلسة استشارية وحتى التسجيل.",
    },
  },
];

const process: LocalizedText[] = [
  { en: "Book a free discovery consultation with one of our advisors", ar: "احجز جلسة استشارية مجانية مع أحد مستشارينا" },
  { en: "Complete a goals and aptitude assessment", ar: "أكمل تقييماً لأهدافك وقدراتك" },
  { en: "Receive a personalised academic and career plan", ar: "استلم خطة أكاديمية ومهنية مخصصة لك" },
  { en: "Work with your advisor through applications and beyond", ar: "تابع مع مستشارك خلال التقديم وما بعده" },
];

export default async function EducationalConsultingPage({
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
        title={dict.pages.educationalConsulting.title}
        subtitle={dict.pages.educationalConsulting.subtitle}
      />

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SectionHeading
              align="start"
              eyebrow={dict.nav.educationalConsulting}
              title={locale === "ar" ? "كيف نساعدك" : "What We Help You With"}
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {focusAreas.map((area) => (
                <Card key={area.title.en}>
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={area.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="text-base font-bold text-brand-950">{t(area.title, locale)}</h3>
                  <p className="mt-2 text-sm text-slate-600">{t(area.description, locale)}</p>
                </Card>
              ))}
            </div>

            <div className="mt-14">
              <h2 className="text-2xl font-bold text-brand-950">
                {locale === "ar" ? "كيف تتم عملية الاستشارة" : "How Consulting Works"}
              </h2>
              <ol className="mt-5 space-y-4">
                {process.map((step, i) => (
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

          <Card className="self-start sticky top-24">
            <SectionHeading
              align="start"
              title={dict.common.bookConsultation}
              subtitle={dict.nav.educationalConsulting}
            />
            <div className="mt-6">
              <InquiryForm
                serviceName={dict.nav.educationalConsulting}
                extraFields={["educationLevel", "preferredDate"]}
                source="educational_consulting"
                submitLabel={dict.common.bookConsultation}
              />
            </div>
          </Card>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
