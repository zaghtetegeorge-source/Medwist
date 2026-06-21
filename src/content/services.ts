import type { LT } from "./types";

export interface Service {
  slug: string;
  name: LT;
  shortDescription: LT;
  icon: string;
  href: string;
  group: "core" | "support";
}

export const services: Service[] = [
  {
    slug: "study-abroad",
    name: { en: "Study Abroad", ar: "الدراسة في الخارج" },
    shortDescription: {
      en: "Personalised guidance to help you choose the right country, university and program.",
      ar: "إرشاد شخصي يساعدك على اختيار الدولة والجامعة والبرنامج المناسب.",
    },
    icon: "Plane",
    href: "/study-abroad",
    group: "core",
  },
  {
    slug: "university-admissions",
    name: { en: "University Admissions", ar: "القبول الجامعي" },
    shortDescription: {
      en: "End-to-end support with applications, documents and offer acceptance.",
      ar: "دعم كامل في التقديم والمستندات وقبول العروض الجامعية.",
    },
    icon: "GraduationCap",
    href: "/university-admissions",
    group: "core",
  },
  {
    slug: "training-programs",
    name: { en: "Training Programs", ar: "البرامج التدريبية" },
    shortDescription: {
      en: "Professional certifications in business, leadership, IT and management.",
      ar: "شهادات مهنية في الأعمال والقيادة وتقنية المعلومات والإدارة.",
    },
    icon: "Briefcase",
    href: "/training-programs",
    group: "core",
  },
  {
    slug: "international-exams",
    name: { en: "International Exams", ar: "الاختبارات الدولية" },
    shortDescription: {
      en: "Registration and preparation support for the world's leading English exams.",
      ar: "دعم في التسجيل والتحضير لأهم اختبارات اللغة الإنجليزية العالمية.",
    },
    icon: "BookOpen",
    href: "/international-exams",
    group: "core",
  },
  {
    slug: "educational-consulting",
    name: { en: "Educational Consulting", ar: "الاستشارات التعليمية" },
    shortDescription: {
      en: "One-on-one consultations to plan your academic and career path.",
      ar: "جلسات استشارية فردية لتخطيط مسارك الأكاديمي والمهني.",
    },
    icon: "Users",
    href: "/educational-consulting",
    group: "support",
  },
  {
    slug: "student-services",
    name: { en: "Student Support Services", ar: "خدمات دعم الطلاب" },
    shortDescription: {
      en: "Visa guidance, accommodation, travel and ongoing support abroad.",
      ar: "إرشاد التأشيرات والسكن والسفر والدعم المستمر في الخارج.",
    },
    icon: "LifeBuoy",
    href: "/student-services",
    group: "support",
  },
];
