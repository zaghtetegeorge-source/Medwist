"use client";

import Link from "next/link";
import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { t } from "@/lib/i18n/config";
import { successStories } from "@/content/successStories";

export function SuccessStoriesSection() {
  const { locale, dict } = useLocale();
  const home = `/${locale}`;

  return (
    <Section className="bg-slate-50">
      <SectionHeading
        title={dict.home.successStories.title}
        subtitle={dict.home.successStories.subtitle}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {successStories.slice(0, 3).map((story) => (
          <Card key={story.slug} className="flex flex-col">
            <Icon name="Quote" className="h-6 w-6 text-brand-300" />
            <p className="mt-3 flex-1 text-sm text-slate-600">{t(story.testimonial, locale)}</p>
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="font-bold text-brand-950">{story.name}</p>
              <p className="text-sm text-slate-500">
                {story.university}, {t(story.country, locale)}
              </p>
              <Badge variant="brand" className="mt-2">
                {t(story.program, locale)}
              </Badge>
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button href={`${home}/success-stories`} variant="outline">
          {dict.common.viewAll}
        </Button>
      </div>
    </Section>
  );
}
