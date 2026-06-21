"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { Card } from "../ui/Card";
import { Icon } from "../ui/Icon";
import { t, type LocalizedText } from "@/lib/i18n/config";

const reasons: { icon: string; title: LocalizedText; description: LocalizedText }[] = [
  {
    icon: "GraduationCap",
    title: { en: "Certified Education Advisors", ar: "مستشارون تعليميون معتمدون" },
    description: {
      en: "Our advisors are trained and certified to guide you through every academic decision.",
      ar: "مستشارونا مدرّبون ومعتمدون لإرشادك في كل قرار أكاديمي.",
    },
  },
  {
    icon: "Globe2",
    title: { en: "60+ Partner Institutions", ar: "أكثر من 60 مؤسسة شريكة" },
    description: {
      en: "A wide network of universities and training providers across the globe.",
      ar: "شبكة واسعة من الجامعات ومزودي التدريب حول العالم.",
    },
  },
  {
    icon: "ShieldCheck",
    title: { en: "Authorised Cambridge Centre", ar: "مركز معتمد لاختبارات كامبردج" },
    description: {
      en: "Officially authorised to deliver Cambridge English examinations in Dubai.",
      ar: "معتمدون رسمياً لتقديم اختبارات كامبردج الإنجليزية في دبي.",
    },
  },
  {
    icon: "HeartHandshake",
    title: { en: "End-to-End Support", ar: "دعم متكامل من البداية للنهاية" },
    description: {
      en: "From your first consultation to settling into student life — we stay with you.",
      ar: "من أول استشارة إلى الاستقرار في الحياة الطلابية — نبقى معك في كل خطوة.",
    },
  },
];

export function WhyMidwest() {
  const { locale, dict } = useLocale();

  return (
    <Section className="bg-white">
      <SectionHeading title={dict.home.why.title} subtitle={dict.home.why.subtitle} />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason) => (
          <Card key={reason.title.en} className="text-center">
            <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Icon name={reason.icon} className="h-6 w-6" />
            </span>
            <h3 className="font-bold text-brand-950">{t(reason.title, locale)}</h3>
            <p className="mt-2 text-sm text-slate-600">{t(reason.description, locale)}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
