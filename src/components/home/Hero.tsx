"use client";

import { useLocale } from "../providers/LocaleProvider";
import { Container } from "../ui/Container";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { Blob } from "../ui/Blob";
import { homeStats } from "@/content/stats";

export function Hero() {
  const { locale, dict } = useLocale();
  const home = `/${locale}`;

  return (
    <section className="relative overflow-hidden bg-brand-50 py-20 sm:py-28">
      <Blob className="rtl-flip pointer-events-none absolute -top-16 -end-20 h-80 w-80 text-brand-200/60" />
      <Blob className="rtl-flip pointer-events-none absolute -bottom-24 -start-16 h-72 w-72 text-brand-300/30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-in-up flex justify-center">
            <Badge variant="outline">{dict.meta.tagline}</Badge>
          </div>
          <h1 className="animate-fade-in-up mt-6 font-serif text-4xl font-bold tracking-tight text-brand-950 sm:text-5xl lg:text-6xl">
            {dict.home.hero.title}
          </h1>
          <p className="animate-fade-in-up mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
            {dict.home.hero.subtitle}
          </p>
          <div className="animate-fade-in-up mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href={`${home}/contact`} variant="primary" size="lg">
              {dict.common.bookConsultation}
            </Button>
            <Button href={`${home}/university-admissions`} variant="outline" size="lg" className="bg-white">
              {dict.common.applyNow}
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 rounded-3xl bg-white/70 p-6 shadow-sm shadow-brand-900/5 ring-1 ring-brand-100 sm:grid-cols-4 sm:p-8">
          {homeStats.map((stat) => (
            <div key={stat.labelKey} className="text-center">
              <p className="font-serif text-3xl font-bold text-brand-600 sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-600">
                {dict.home.hero[stat.labelKey]}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
