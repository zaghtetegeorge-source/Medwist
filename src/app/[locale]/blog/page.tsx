import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { blogPosts } from "@/content/blogPosts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.pages.blog.title,
    description: dict.pages.blog.subtitle,
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const home = `/${locale}`;

  return (
    <>
      <PageHero title={dict.pages.blog.title} subtitle={dict.pages.blog.subtitle} />

      <Section className="bg-white">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`${home}/blog/${post.slug}`}>
              <Card className="flex h-full flex-col transition-shadow hover:shadow-md">
                <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={post.icon} className="h-6 w-6" />
                </span>
                <Badge variant="outline" className="self-start">
                  {t(post.category, locale)}
                </Badge>
                <h3 className="mt-3 text-lg font-bold text-brand-950">{t(post.title, locale)}</h3>
                <p className="mt-2 flex-1 text-sm text-slate-600">{t(post.excerpt, locale)}</p>
                <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Icon name="Calendar" className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Icon name="Clock" className="h-3.5 w-3.5" />
                    {post.readTimeMinutes} {locale === "ar" ? "دقائق قراءة" : "min read"}
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
