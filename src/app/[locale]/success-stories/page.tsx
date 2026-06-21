import type { Metadata } from "next";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { FinalCTA } from "@/components/home/FinalCTA";
import { successStories } from "@/content/successStories";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.pages.successStories.title,
    description: dict.pages.successStories.subtitle,
  };
}

export default async function SuccessStoriesPage({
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
        title={dict.pages.successStories.title}
        subtitle={dict.pages.successStories.subtitle}
      />

      <Section className="bg-white">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {successStories.map((story) => (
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
      </Section>

      <FinalCTA />
    </>
  );
}
