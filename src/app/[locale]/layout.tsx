import type { Metadata } from "next";
import { Geist, Geist_Mono, Cairo, Lora } from "next/font/google";
import "../globals.css";
import { locales, dir, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingContactWidget } from "@/components/widgets/FloatingContactWidget";
import { LeadPopup } from "@/components/widgets/LeadPopup";
import { Analytics } from "@/components/analytics/Analytics";
import { siteConfig } from "@/lib/site-config";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return {
    title: {
      default: `${dict.meta.siteName} — ${dict.meta.tagline}`,
      template: `%s | ${dict.meta.siteName}`,
    },
    description: dict.home.hero.subtitle,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      languages: { en: "/en", ar: "/ar" },
    },
    openGraph: {
      title: dict.meta.siteName,
      description: dict.home.hero.subtitle,
      url: siteConfig.url,
      siteName: dict.meta.siteName,
      locale: locale === "ar" ? "ar_AE" : "en_US",
      type: "website",
    },
  } as Metadata;
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  return (
    <html lang={locale} dir={dir(locale)}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} ${lora.variable} antialiased`}
      >
        <Analytics />
        <LocaleProvider locale={locale} dict={dict}>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingContactWidget />
          <LeadPopup />
        </LocaleProvider>
      </body>
    </html>
  );
}
