"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { t, type LocalizedText } from "@/lib/i18n/config";

const story: LocalizedText[] = [
  {
    en: "Midwest Education was founded in Dubai with a simple promise: Live, Learn, Grow. We believe every student deserves clear, honest guidance when making one of the biggest decisions of their life — where and what to study.",
    ar: "تأسست ميدويست للتعليم في دبي بوعد بسيط: عيش، تعلّم، تطوّر. نؤمن بأن كل طالب يستحق إرشاداً واضحاً وصادقاً عند اتخاذ أحد أهم قرارات حياته — أين وماذا يدرس.",
  },
  {
    en: "Today, our team of certified advisors supports students and professionals across study abroad, university admissions, professional training and international examinations — all from one trusted office in Al Nahda, Dubai.",
    ar: "اليوم، يدعم فريقنا من المستشارين المعتمدين الطلاب والمهنيين في مجالات الدراسة بالخارج والقبول الجامعي والتدريب المهني والاختبارات الدولية — كل ذلك من مكتب واحد موثوق في النهضة، دبي.",
  },
];

const values: { icon: string; title: LocalizedText; description: LocalizedText }[] = [
  {
    icon: "Target",
    title: { en: "Our Mission", ar: "مهمتنا" },
    description: {
      en: "To empower students and professionals with clear, personalised guidance that opens doors to global education and career opportunities.",
      ar: "تمكين الطلاب والمهنيين بإرشاد واضح وشخصي يفتح أمامهم أبواب التعليم والفرص المهنية العالمية.",
    },
  },
  {
    icon: "Eye",
    title: { en: "Our Vision", ar: "رؤيتنا" },
    description: {
      en: "To be the most trusted education and training partner in the region, known for integrity and real student outcomes.",
      ar: "أن نكون الشريك التعليمي والتدريبي الأكثر ثقة في المنطقة، معروفين بالمصداقية والنتائج الحقيقية لطلابنا.",
    },
  },
  {
    icon: "Gem",
    title: { en: "Our Values", ar: "قيمنا" },
    description: {
      en: "Transparency, genuine care and a commitment to matching every student with the right opportunity — not just the easiest one.",
      ar: "الشفافية والاهتمام الحقيقي والالتزام بربط كل طالب بالفرصة المناسبة له — لا الأسهل فقط.",
    },
  },
];

export function AboutContent() {
  const { locale } = useLocale();

  return (
    <Section className="bg-white">
      <div className="mx-auto max-w-3xl space-y-5 text-center text-lg leading-relaxed text-slate-600">
        {story.map((paragraph, i) => (
          <p key={i}>{t(paragraph, locale)}</p>
        ))}
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-3">
        {values.map((value) => (
          <Card key={value.title.en} className="text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon name={value.icon} className="h-6 w-6" />
            </span>
            <h3 className="font-bold text-brand-950">{t(value.title, locale)}</h3>
            <p className="mt-2 text-sm text-slate-600">{t(value.description, locale)}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
