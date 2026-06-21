"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { FaqAccordion } from "../ui/FaqAccordion";
import { generalFaqs } from "@/content/faqs";

export function FAQSection() {
  const { dict } = useLocale();

  return (
    <Section className="bg-slate-50">
      <SectionHeading title={dict.home.faq.title} subtitle={dict.home.faq.subtitle} />
      <div className="mx-auto mt-12 max-w-3xl">
        <FaqAccordion items={generalFaqs} />
      </div>
    </Section>
  );
}
