import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n/config";
import { siteConfig } from "@/lib/site-config";
import { countries } from "@/content/countries";
import { trainingCategories } from "@/content/trainingCategories";
import { exams } from "@/content/exams";
import { cambridgeExams } from "@/content/cambridgeExams";
import { blogPosts } from "@/content/blogPosts";

const staticPaths = [
  "",
  "/about",
  "/study-abroad",
  "/university-admissions",
  "/training-programs",
  "/international-exams",
  "/cambridge",
  "/educational-consulting",
  "/student-services",
  "/success-stories",
  "/blog",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: new Date(),
      });
    }
    for (const country of countries) {
      entries.push({ url: `${siteConfig.url}/${locale}/study-abroad/${country.slug}`, lastModified: new Date() });
    }
    for (const category of trainingCategories) {
      entries.push({ url: `${siteConfig.url}/${locale}/training-programs/${category.slug}`, lastModified: new Date() });
    }
    for (const exam of exams) {
      entries.push({ url: `${siteConfig.url}/${locale}/international-exams/${exam.slug}`, lastModified: new Date() });
    }
    for (const exam of cambridgeExams) {
      entries.push({ url: `${siteConfig.url}/${locale}/cambridge/${exam.slug}`, lastModified: new Date() });
    }
    for (const post of blogPosts) {
      entries.push({ url: `${siteConfig.url}/${locale}/blog/${post.slug}`, lastModified: new Date() });
    }
  }

  return entries;
}
