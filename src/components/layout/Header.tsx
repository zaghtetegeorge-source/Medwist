"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { useLocale } from "../providers/LocaleProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { t } from "@/lib/i18n/config";
import { services } from "@/content/services";
import { countries } from "@/content/countries";
import { trainingCategories } from "@/content/trainingCategories";
import { exams } from "@/content/exams";
import { cambridgeExams } from "@/content/cambridgeExams";

export function Header() {
  const { locale, dict } = useLocale();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const home = `/${locale}`;

  const navLink = (href: string, label: string) => (
    <Link
      href={`${home}${href}`}
      className="text-sm font-semibold text-brand-950 transition-colors hover:text-brand-600"
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href={home} className="flex items-center gap-2 shrink-0">
          <Image
            src="/images/midwest-logo.jpg"
            alt={dict.meta.siteName}
            width={44}
            height={44}
            className="rounded-lg object-cover"
          />
          <span className="hidden text-lg font-bold text-brand-950 sm:block">
            {dict.meta.siteName}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLink("", dict.nav.home)}
          {navLink("/about", dict.nav.about)}

          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-semibold text-brand-950 transition-colors hover:text-brand-600"
              onClick={() => setMegaOpen((v) => !v)}
              aria-expanded={megaOpen}
            >
              {dict.nav.programsTrigger}
              <Icon
                name="ChevronDown"
                className={clsx(
                  "h-4 w-4 transition-transform",
                  megaOpen && "rotate-180",
                )}
              />
            </button>

            {megaOpen && (
              <div className="absolute start-1/2 top-full z-50 w-[min(90vw,920px)] -translate-x-1/2 rtl:translate-x-1/2 pt-4">
                <div className="grid grid-cols-4 gap-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/10">
                  <MegaColumn title={dict.nav.megaMenu.destinationsTitle}>
                    {countries.map((c) => (
                      <MegaLink
                        key={c.slug}
                        href={`${home}/study-abroad/${c.slug}`}
                        label={`${c.flagEmoji} ${t(c.name, locale)}`}
                      />
                    ))}
                    <MegaFooterLink
                      href={`${home}/study-abroad`}
                      label={dict.nav.studyAbroad}
                    />
                  </MegaColumn>

                  <MegaColumn title={dict.nav.megaMenu.trainingTitle}>
                    {trainingCategories.slice(0, 6).map((c) => (
                      <MegaLink
                        key={c.slug}
                        href={`${home}/training-programs/${c.slug}`}
                        label={t(c.name, locale)}
                        icon={c.icon}
                      />
                    ))}
                    <MegaFooterLink
                      href={`${home}/training-programs`}
                      label={dict.nav.megaMenu.viewAllTraining}
                    />
                  </MegaColumn>

                  <MegaColumn title={dict.nav.megaMenu.examsTitle}>
                    {exams.map((e) => (
                      <MegaLink
                        key={e.slug}
                        href={`${home}/international-exams/${e.slug}`}
                        label={t(e.name, locale)}
                        icon={e.icon}
                      />
                    ))}
                    {cambridgeExams.map((e) => (
                      <MegaLink
                        key={e.slug}
                        href={`${home}/cambridge/${e.slug}`}
                        label={t(e.shortName, locale)}
                        icon="BadgeCheck"
                      />
                    ))}
                    <MegaFooterLink
                      href={`${home}/cambridge`}
                      label={dict.nav.cambridgeExams}
                    />
                  </MegaColumn>

                  <MegaColumn title={dict.nav.megaMenu.servicesTitle}>
                    {services.map((s) => (
                      <MegaLink
                        key={s.slug}
                        href={`${home}${s.href}`}
                        label={t(s.name, locale)}
                        icon={s.icon}
                      />
                    ))}
                  </MegaColumn>
                </div>
              </div>
            )}
          </div>

          {navLink("/cambridge", dict.nav.cambridgeExams)}
          {navLink("/success-stories", dict.nav.successStories)}
          {navLink("/blog", dict.nav.blog)}
          {navLink("/contact", dict.nav.contact)}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitcher className="text-sm" />
          <Button href={`${home}/contact`} size="sm">
            {dict.common.bookConsultation}
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-brand-950 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={locale === "ar" ? "القائمة" : "Menu"}
        >
          <Icon name={mobileOpen ? "X" : "Menu"} className="h-6 w-6" />
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLink("", dict.nav.home)}
            {navLink("/about", dict.nav.about)}
            {navLink("/study-abroad", dict.nav.studyAbroad)}
            {navLink("/university-admissions", dict.nav.universityAdmissions)}
            {navLink("/training-programs", dict.nav.trainingPrograms)}
            {navLink("/international-exams", dict.nav.internationalExams)}
            {navLink("/cambridge", dict.nav.cambridgeExams)}
            {navLink("/educational-consulting", dict.nav.educationalConsulting)}
            {navLink("/student-services", dict.nav.studentServices)}
            {navLink("/success-stories", dict.nav.successStories)}
            {navLink("/blog", dict.nav.blog)}
            {navLink("/contact", dict.nav.contact)}
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-4">
              <LanguageSwitcher className="text-sm" />
              <Button href={`${home}/contact`} size="sm">
                {dict.common.bookConsultation}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function MegaColumn({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-3 text-xs font-bold uppercase tracking-wide text-brand-500">
        {title}
      </p>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}

function MegaLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon?: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
    >
      {icon && <Icon name={icon} className="h-4 w-4 shrink-0 text-brand-500" />}
      <span>{label}</span>
    </Link>
  );
}

function MegaFooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="mt-1 flex items-center gap-1 border-t border-slate-100 pt-2 text-sm font-semibold text-brand-600 hover:text-brand-700"
    >
      {label}
      <Icon name="ArrowRight" className="h-3.5 w-3.5 rtl-flip" />
    </Link>
  );
}
