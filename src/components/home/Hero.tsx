"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { homeStats } from "@/content/stats";

export function Hero() {
  const { locale, dict } = useLocale();
  const home = `/${locale}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-950 via-brand-900 to-brand-700 py-20 sm:py-28">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, white 0, transparent 35%), radial-gradient(circle at 80% 60%, white 0, transparent 30%)",
        }}
      />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-in-up flex justify-center">
            <Badge variant="white">{dict.meta.tagline}</Badge>
          </div>
          <h1 className="animate-fade-in-up mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {dict.home.hero.title}
          </h1>
          <p className="animate-fade-in-up mt-6 text-lg leading-relaxed text-brand-100 sm:text-xl">
            {dict.home.hero.subtitle}
          </p>
          <div className="animate-fade-in-up mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href={`${home}/contact`} variant="white" size="lg">
              {dict.common.bookConsultation}
            </Button>
            <Button href={`${home}/university-admissions`} variant="outlineWhite" size="lg">
              {dict.common.applyNow}
            </Button>
            <Button href={`${home}/training-programs`} variant="ghostWhite" size="lg">
              {dict.common.explorePrograms}
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {homeStats.map((stat) => (
            <div key={stat.labelKey} className="text-center">
              <p className="text-3xl font-bold text-white sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm text-brand-200">
                {dict.home.hero[stat.labelKey]}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
