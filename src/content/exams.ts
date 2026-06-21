import type { LT } from "./types";

export interface ExamInfo {
  slug: string;
  name: LT;
  fullName: LT;
  description: LT;
  format: LT;
  bestFor: LT;
  icon: string;
}

export const exams: ExamInfo[] = [
  {
    slug: "toefl",
    name: { en: "TOEFL", ar: "TOEFL" },
    fullName: { en: "Test of English as a Foreign Language", ar: "اختبار الإنجليزية كلغة أجنبية" },
    description: {
      en: "Globally accepted by universities in the US, Canada and beyond, measuring academic English proficiency.",
      ar: "معتمد عالمياً من جامعات الولايات المتحدة وكندا وغيرها، ويقيس الكفاءة الأكاديمية في اللغة الإنجليزية.",
    },
    format: {
      en: "Reading, Listening, Speaking and Writing sections, fully computer-based.",
      ar: "أقسام القراءة والاستماع والتحدث والكتابة، بالكامل على الحاسوب.",
    },
    bestFor: {
      en: "Students applying to universities, particularly in North America.",
      ar: "الطلاب المتقدمون للجامعات، خصوصاً في أمريكا الشمالية.",
    },
    icon: "FileText",
  },
  {
    slug: "toeic",
    name: { en: "TOEIC", ar: "TOEIC" },
    fullName: { en: "Test of English for International Communication", ar: "اختبار الإنجليزية للتواصل الدولي" },
    description: {
      en: "Focused on workplace English communication, widely used by employers worldwide.",
      ar: "يركز على التواصل بالإنجليزية في بيئة العمل، ويستخدمه أصحاب العمل حول العالم.",
    },
    format: {
      en: "Listening & Reading test, with optional Speaking & Writing modules.",
      ar: "اختبار استماع وقراءة، مع وحدات تحدث وكتابة اختيارية.",
    },
    bestFor: {
      en: "Professionals and employees seeking workplace English certification.",
      ar: "المهنيون والموظفون الراغبون في شهادة إنجليزية لبيئة العمل.",
    },
    icon: "Building2",
  },
  {
    slug: "languagecert",
    name: { en: "LanguageCert", ar: "LanguageCert" },
    fullName: { en: "LanguageCert International ESOL", ar: "LanguageCert الدولية لشهادات الإنجليزية" },
    description: {
      en: "A flexible, UK-regulated English qualification accepted for study, work and immigration.",
      ar: "شهادة إنجليزية مرنة ومنظمة من المملكة المتحدة، معتمدة للدراسة والعمل والهجرة.",
    },
    format: {
      en: "Available as paper-based or computer-based tests across all four skills.",
      ar: "متوفر كاختبار ورقي أو على الحاسوب يغطي المهارات الأربع.",
    },
    bestFor: {
      en: "Students and professionals needing a SELT-approved English qualification.",
      ar: "الطلاب والمهنيون الذين يحتاجون شهادة إنجليزية معتمدة من نوع SELT.",
    },
    icon: "BadgeCheck",
  },
  {
    slug: "oxford-test-of-english",
    name: { en: "Oxford Test of English", ar: "اختبار أكسفورد للإنجليزية" },
    fullName: { en: "Oxford Test of English", ar: "Oxford Test of English" },
    description: {
      en: "An adaptive online English test from Oxford University Press, fast and accurate.",
      ar: "اختبار إنجليزية تكيفي عبر الإنترنت من مطبعة جامعة أكسفورد، سريع ودقيق.",
    },
    format: {
      en: "Modular, adaptive test covering Reading, Listening, Speaking and Writing.",
      ar: "اختبار تكيفي مرن يغطي القراءة والاستماع والتحدث والكتابة.",
    },
    bestFor: {
      en: "Students and professionals who need fast, flexible results.",
      ar: "الطلاب والمهنيون الذين يحتاجون نتائج سريعة ومرنة.",
    },
    icon: "Sparkles",
  },
];

export function getExamBySlug(slug: string) {
  return exams.find((e) => e.slug === slug);
}
