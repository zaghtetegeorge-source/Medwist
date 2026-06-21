"use client";

import Link from "next/link";
import { useLocale } from "../providers/LocaleProvider";
import { Section, SectionHeading } from "../ui/Section";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { t } from "@/lib/i18n/config";
import { blogPosts } from "@/content/blogPosts";

export function BlogPreview() {
  const { locale, dict } = useLocale();
  const home = `/${locale}`;
  const latest = blogPosts.slice(0, 3);

  return (
    <Section className="bg-gradient-to-br from-brand-950 to-brand-900">
      <SectionHeading
        title={dict.home.blogPreview.title}
        subtitle={dict.home.blogPreview.subtitle}
        light
      />
      <div className="carousel-track mt-12 flex gap-6 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible">
        {latest.map((post) => (
          <Link
            key={post.slug}
            href={`${home}/blog/${post.slug}`}
            className="carousel-card flex w-[280px] shrink-0 flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/10 sm:w-auto"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-brand-200">
              <Icon name={post.icon} className="h-5 w-5" />
            </span>
            <p className="mt-4 text-xs uppercase tracking-wide text-brand-300">
              {t(post.category, locale)}
            </p>
            <h3 className="mt-2 font-serif text-lg font-bold text-white">
              {t(post.title, locale)}
            </h3>
            <p className="mt-2 flex-1 text-sm text-brand-200">{t(post.excerpt, locale)}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
              {dict.common.readMore}
              <Icon name="ArrowRight" className="h-3.5 w-3.5 rtl-flip" />
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button href={`${home}/blog`} variant="outlineWhite" size="lg">
          {dict.common.viewAll}
        </Button>
      </div>
    </Section>
  );
}
