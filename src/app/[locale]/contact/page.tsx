import type { Metadata } from "next";
import { isLocale, t, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { PageHero } from "@/components/layout/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "@/components/forms/ContactForm";
import { BookingForm } from "@/components/forms/BookingForm";
import { siteConfig } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);
  return {
    title: dict.pages.contact.title,
    description: dict.pages.contact.subtitle,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const dict = getDictionary(locale);

  const contactDetails = [
    {
      icon: "MapPin",
      label: locale === "ar" ? "العنوان" : "Address",
      value: t(siteConfig.address, locale),
    },
    {
      icon: "Phone",
      label: locale === "ar" ? "الهاتف" : "Phone",
      value: siteConfig.phoneDisplay,
      href: `tel:${siteConfig.phoneE164}`,
    },
    {
      icon: "Mail",
      label: locale === "ar" ? "البريد الإلكتروني" : "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
    },
    {
      icon: "Clock",
      label: locale === "ar" ? "ساعات العمل" : "Working Hours",
      value:
        locale === "ar"
          ? "الأحد - الخميس: 9 صباحاً - 6 مساءً"
          : "Sunday – Thursday: 9:00 AM – 6:00 PM",
    },
  ];

  return (
    <>
      <PageHero title={dict.pages.contact.title} subtitle={dict.pages.contact.subtitle} />

      <Section className="bg-white">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-1">
            {contactDetails.map((detail) => (
              <Card key={detail.label} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={detail.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-500">{detail.label}</p>
                  {detail.href ? (
                    <a href={detail.href} className="font-semibold text-brand-950 hover:text-brand-600">
                      {detail.value}
                    </a>
                  ) : (
                    <p className="font-semibold text-brand-950">{detail.value}</p>
                  )}
                </div>
              </Card>
            ))}

            <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50 text-slate-400">
              <div className="text-center">
                <Icon name="Map" className="mx-auto h-8 w-8" />
                <p className="mt-2 text-xs">{locale === "ar" ? "خريطة الموقع" : "Map placeholder"}</p>
              </div>
            </div>
          </div>

          <Card className="lg:col-span-2">
            <SectionHeading align="start" title={dict.pages.contact.title} subtitle={dict.pages.contact.subtitle} />
            <div className="mt-6">
              <ContactForm />
            </div>
          </Card>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading title={dict.booking.title} subtitle={dict.booking.subtitle} />
        <Card className="mx-auto mt-10 max-w-2xl">
          <BookingForm />
        </Card>
      </Section>
    </>
  );
}
