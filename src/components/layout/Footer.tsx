"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "../providers/LocaleProvider";
import { Icon } from "../ui/Icon";
import { t } from "@/lib/i18n/config";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/content/services";

export function Footer() {
  const { locale, dict } = useLocale();
  const home = `/${locale}`;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-50">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href={home} className="flex items-center gap-2">
              <Image
                src="/images/midwest-logo.jpg"
                alt={dict.meta.siteName}
                width={40}
                height={40}
                className="rounded-lg object-cover"
              />
              <span className="text-lg font-bold text-brand-950">
                {dict.meta.siteName}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {dict.footer.description}
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: "Instagram", href: siteConfig.social.instagram },
                { icon: "Facebook", href: siteConfig.social.facebook },
                { icon: "Linkedin", href: siteConfig.social.linkedin },
              ].map((s) => (
                <a
                  key={s.icon}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-200 text-brand-700 transition-colors hover:bg-brand-600 hover:text-white"
                  aria-label={s.icon}
                >
                  <Icon name={s.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-wide text-brand-950">
              {dict.footer.quickLinks}
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-600">
              <li><Link href={home} className="hover:text-brand-700">{dict.nav.home}</Link></li>
              <li><Link href={`${home}/about`} className="hover:text-brand-700">{dict.nav.about}</Link></li>
              <li><Link href={`${home}/success-stories`} className="hover:text-brand-700">{dict.nav.successStories}</Link></li>
              <li><Link href={`${home}/blog`} className="hover:text-brand-700">{dict.nav.blog}</Link></li>
              <li><Link href={`${home}/contact`} className="hover:text-brand-700">{dict.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-wide text-brand-950">
              {dict.footer.ourServices}
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-slate-600">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`${home}${s.href}`} className="hover:text-brand-700">
                    {t(s.name, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-wide text-brand-950">
              {dict.footer.contactUs}
            </p>
            <ul className="flex flex-col gap-3 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <Icon name="MapPin" className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                <span>
                  <span className="block text-xs uppercase tracking-wide text-brand-500">
                    {dict.footer.officeLabel}
                  </span>
                  {t(siteConfig.address, locale)}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="Phone" className="h-4 w-4 shrink-0 text-brand-500" />
                <a href={`tel:${siteConfig.phoneE164}`} className="hover:text-brand-700">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Icon name="Mail" className="h-4 w-4 shrink-0 text-brand-500" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-700">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-brand-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {dict.meta.siteName}. {dict.footer.rights}
          </p>
          <div className="flex gap-5">
            <Link href={`${home}/contact`} className="hover:text-brand-700">
              {dict.footer.privacyPolicy}
            </Link>
            <Link href={`${home}/contact`} className="hover:text-brand-700">
              {dict.footer.termsOfService}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
