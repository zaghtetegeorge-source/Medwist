"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { siteConfig } from "@/lib/site-config";

export function FinalCTA() {
  const { locale, dict } = useLocale();
  const home = `/${locale}`;

  return (
    <section className="bg-gradient-to-br from-brand-700 to-brand-950 py-16 sm:py-20">
      <Container className="text-center">
        <h2 className="font-serif text-3xl font-bold text-white sm:text-4xl">
          {dict.home.finalCta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-100">
          {dict.home.finalCta.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href={`${home}/contact`} variant="white" size="lg">
            {dict.common.bookConsultation}
          </Button>
          <Button href={`tel:${siteConfig.phoneE164}`} variant="outlineWhite" size="lg">
            {dict.common.callNow}
          </Button>
        </div>
      </Container>
    </section>
  );
}
