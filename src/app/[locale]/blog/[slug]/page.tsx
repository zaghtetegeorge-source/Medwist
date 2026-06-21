import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { FinalCTA } from "@/components/home/FinalCTA";
import { blogPosts, getBlogPostBySlug } from "@/content/blogPosts";
import { locales } from "@/lib/i18n/config";

export function generateStaticParams() {
  return locales.flatMap((locale) => blogPosts.map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: t(post.title, locale),
    description: t(post.excerpt, locale),
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  const home = `/${locale}`;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow={t(post.category, locale)} title={t(post.title, locale)} subtitle={t(post.excerpt, locale)} />

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <Icon name="Calendar" className="h-4 w-4" />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="Clock" className="h-4 w-4" />
                {post.readTimeMinutes} {locale === "ar" ? "دقائق قراءة" : "min read"}
              </span>
            </div>
            <div className="mt-6 space-y-5 text-slate-700">
              {post.content.map((paragraph, index) => (
                <p key={index}>{t(paragraph, locale)}</p>
              ))}
            </div>

            <Card className="mt-10 bg-brand-50">
              <p className="font-bold text-brand-950">
                {locale === "ar" ? "تحتاج مساعدة في هذا الموضوع؟" : "Need help with this topic?"}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                {locale === "ar"
                  ? "تواصل مع مستشاري ميدويست للحصول على إرشاد شخصي."
                  : "Reach out to a Midwest advisor for personalised guidance."}
              </p>
              <Button href={`${home}/contact`} variant="primary" className="mt-4 self-start">
                {dict.common.bookConsultation}
              </Button>
            </Card>
          </div>

          <div className="self-start">
            <h2 className="text-lg font-bold text-brand-950">
              {locale === "ar" ? "مقالات ذات صلة" : "Related Articles"}
            </h2>
            <div className="mt-5 space-y-4">
              {related.map((p) => (
                <Link key={p.slug} href={`${home}/blog/${p.slug}`}>
                  <Card className="transition-shadow hover:shadow-md">
                    <Badge variant="outline">{t(p.category, locale)}</Badge>
                    <h3 className="mt-2 text-sm font-bold text-brand-950">{t(p.title, locale)}</h3>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
