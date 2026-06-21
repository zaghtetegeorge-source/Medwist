import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { AboutContent } from "./AboutContent";
import { WhyMidwest } from "@/components/home/WhyMidwest";
import { Accreditations } from "@/components/home/Accreditations";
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
    title: dict.pages.about.title,
    description: dict.pages.about.subtitle,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <>
      <PageHero title={dict.pages.about.title} subtitle={dict.pages.about.subtitle} />
      <AboutContent />
      <WhyMidwest />
      <Accreditations />
      <FinalCTA />
    </>
  );
}
