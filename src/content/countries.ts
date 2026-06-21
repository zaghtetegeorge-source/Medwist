import type { LT } from "./types";

export interface Country {
  slug: string;
  name: LT;
  flagEmoji: string;
  heroSubtitle: LT;
  overview: LT;
  universities: string[];
  popularPrograms: LT[];
  admissionRequirements: LT[];
  visaGuidance: LT;
  applicationSteps: LT[];
}

export const countries: Country[] = [
  {
    slug: "uk",
    name: { en: "United Kingdom", ar: "المملكة المتحدة" },
    flagEmoji: "🇬🇧",
    heroSubtitle: {
      en: "World-renowned universities, globally respected degrees and a vibrant student life.",
      ar: "جامعات ذات شهرة عالمية وشهادات معترف بها دولياً وحياة طلابية نابضة بالحياة.",
    },
    overview: {
      en: "The UK is home to some of the world's oldest and most prestigious universities, offering shorter degree durations and a multicultural environment for international students.",
      ar: "تضم المملكة المتحدة بعضاً من أقدم وأرقى الجامعات في العالم، مع مدة دراسة أقصر وبيئة متعددة الثقافات للطلاب الدوليين.",
    },
    universities: [
      "University of Manchester",
      "University of Leeds",
      "Coventry University",
      "University of Hertfordshire",
      "Cardiff Metropolitan University",
    ],
    popularPrograms: [
      { en: "Business & Management", ar: "إدارة الأعمال" },
      { en: "Engineering", ar: "الهندسة" },
      { en: "Computer Science", ar: "علوم الحاسوب" },
      { en: "Law", ar: "القانون" },
    ],
    admissionRequirements: [
      { en: "Completed secondary or undergraduate transcripts", ar: "شهادات الثانوية أو الجامعية مكتملة" },
      { en: "English proficiency test (IELTS, TOEFL or Cambridge equivalent)", ar: "اختبار كفاءة اللغة الإنجليزية (IELTS أو TOEFL أو ما يعادله من كامبردج)" },
      { en: "Personal statement / statement of purpose", ar: "بيان شخصي / بيان الغرض من الدراسة" },
      { en: "Letters of recommendation", ar: "خطابات توصية" },
    ],
    visaGuidance: {
      en: "Our advisors guide you through the UK Student Visa (Route) application, including financial documentation, CAS letters and biometric appointments.",
      ar: "يرافقك مستشارونا خلال طلب تأشيرة الطالب البريطانية، بما في ذلك المستندات المالية وخطابات CAS ومواعيد البصمة.",
    },
    applicationSteps: [
      { en: "Free consultation & profile assessment", ar: "استشارة مجانية وتقييم الملف" },
      { en: "University & program shortlisting", ar: "اختيار قائمة الجامعات والبرامج" },
      { en: "Document preparation & submission", ar: "تحضير المستندات وتقديمها" },
      { en: "Offer acceptance & CAS issuance", ar: "قبول العرض واستخراج CAS" },
      { en: "Visa application & pre-departure briefing", ar: "طلب التأشيرة وجلسة توجيه ما قبل السفر" },
    ],
  },
  {
    slug: "canada",
    name: { en: "Canada", ar: "كندا" },
    flagEmoji: "🇨🇦",
    heroSubtitle: {
      en: "High quality, affordable education with clear pathways to residency and work.",
      ar: "تعليم عالي الجودة وبتكلفة معقولة مع مسارات واضحة للإقامة والعمل.",
    },
    overview: {
      en: "Canada offers a safe, welcoming environment with internationally recognised degrees and strong post-graduation work opportunities.",
      ar: "توفر كندا بيئة آمنة ومرحّبة بالطلاب مع شهادات معترف بها دولياً وفرص عمل قوية بعد التخرج.",
    },
    universities: [
      "University of Manitoba",
      "Conestoga College",
      "Centennial College",
      "Douglas College",
      "Fanshawe College",
    ],
    popularPrograms: [
      { en: "Business Administration", ar: "إدارة الأعمال" },
      { en: "Information Technology", ar: "تقنية المعلومات" },
      { en: "Hospitality Management", ar: "إدارة الضيافة" },
      { en: "Health Sciences", ar: "العلوم الصحية" },
    ],
    admissionRequirements: [
      { en: "Academic transcripts and certificates", ar: "السجلات والشهادات الأكاديمية" },
      { en: "English proficiency test results", ar: "نتائج اختبار كفاءة اللغة الإنجليزية" },
      { en: "Proof of financial support", ar: "إثبات القدرة المالية" },
      { en: "Statement of purpose", ar: "بيان الغرض من الدراسة" },
    ],
    visaGuidance: {
      en: "We support your Canadian Study Permit application, including the Letter of Acceptance, GIC and biometric requirements.",
      ar: "نساعدك في طلب رخصة الدراسة الكندية، شاملاً خطاب القبول وحساب GIC ومتطلبات البصمة.",
    },
    applicationSteps: [
      { en: "Free consultation & profile assessment", ar: "استشارة مجانية وتقييم الملف" },
      { en: "Institution & program selection", ar: "اختيار المؤسسة والبرنامج" },
      { en: "Application & document submission", ar: "تقديم الطلب والمستندات" },
      { en: "Letter of Acceptance (LOA)", ar: "الحصول على خطاب القبول" },
      { en: "Study Permit application", ar: "طلب رخصة الدراسة" },
    ],
  },
  {
    slug: "australia",
    name: { en: "Australia", ar: "أستراليا" },
    flagEmoji: "🇦🇺",
    heroSubtitle: {
      en: "Globally ranked universities and an outstanding quality of student life.",
      ar: "جامعات مصنفة عالمياً ومستوى حياة طلابية متميز.",
    },
    overview: {
      en: "Australia combines top-ranked universities with a relaxed lifestyle, generous work rights for students and a strong migration pathway.",
      ar: "تجمع أستراليا بين جامعات مصنفة عالمياً وأسلوب حياة مريح وحقوق عمل جيدة للطلاب ومسار هجرة قوي.",
    },
    universities: [
      "Victoria University",
      "Western Sydney University",
      "Federation University Australia",
      "Torrens University Australia",
      "Edith Cowan University",
    ],
    popularPrograms: [
      { en: "Business & Commerce", ar: "الأعمال والتجارة" },
      { en: "Engineering", ar: "الهندسة" },
      { en: "Nursing & Health", ar: "التمريض والصحة" },
      { en: "Hospitality & Tourism", ar: "الضيافة والسياحة" },
    ],
    admissionRequirements: [
      { en: "Academic qualifications matching entry level", ar: "مؤهلات أكاديمية تطابق مستوى القبول" },
      { en: "English proficiency test", ar: "اختبار كفاءة اللغة الإنجليزية" },
      { en: "Genuine Temporary Entrant (GTE) statement", ar: "بيان النية الحقيقية للدخول المؤقت" },
      { en: "Financial capacity documents", ar: "مستندات القدرة المالية" },
    ],
    visaGuidance: {
      en: "Our team assists with the Australian Student Visa (Subclass 500), including GTE statements and health insurance (OSHC).",
      ar: "يساعدك فريقنا في طلب تأشيرة الطالب الأسترالية (الفئة 500)، شاملاً بيان GTE والتأمين الصحي OSHC.",
    },
    applicationSteps: [
      { en: "Free consultation & profile assessment", ar: "استشارة مجانية وتقييم الملف" },
      { en: "University & program shortlisting", ar: "اختيار قائمة الجامعات والبرامج" },
      { en: "Application submission", ar: "تقديم الطلب" },
      { en: "Confirmation of Enrolment (CoE)", ar: "تأكيد التسجيل CoE" },
      { en: "Student visa lodgement", ar: "تقديم طلب التأشيرة" },
    ],
  },
  {
    slug: "usa",
    name: { en: "United States", ar: "الولايات المتحدة الأمريكية" },
    flagEmoji: "🇺🇸",
    heroSubtitle: {
      en: "The widest range of programs and institutions of any study destination in the world.",
      ar: "أكبر تنوع في البرامج والمؤسسات التعليمية بين كل وجهات الدراسة في العالم.",
    },
    overview: {
      en: "The United States offers unmatched flexibility in program choice, research opportunities and campus life across thousands of accredited institutions.",
      ar: "توفر الولايات المتحدة مرونة لا مثيل لها في اختيار البرامج وفرص البحث والحياة الجامعية في آلاف المؤسسات المعتمدة.",
    },
    universities: [
      "University of Bridgeport",
      "Northwood University",
      "Lindenwood University",
      "Trine University",
      "Southern New Hampshire University",
    ],
    popularPrograms: [
      { en: "Computer Science", ar: "علوم الحاسوب" },
      { en: "Business Administration (MBA)", ar: "إدارة الأعمال (ماجستير)" },
      { en: "Engineering", ar: "الهندسة" },
      { en: "International Relations", ar: "العلاقات الدولية" },
    ],
    admissionRequirements: [
      { en: "Academic transcripts (with GPA conversion)", ar: "السجلات الأكاديمية (مع تحويل المعدل التراكمي)" },
      { en: "TOEFL, IELTS or Duolingo English Test", ar: "اختبار TOEFL أو IELTS أو Duolingo" },
      { en: "SAT/ACT or GRE/GMAT (program dependent)", ar: "SAT/ACT أو GRE/GMAT (حسب البرنامج)" },
      { en: "Letters of recommendation & essays", ar: "خطابات توصية ومقالات شخصية" },
    ],
    visaGuidance: {
      en: "We guide you through the F-1 Student Visa process, including the I-20, SEVIS fee and visa interview preparation.",
      ar: "نرشدك خلال إجراءات تأشيرة الطالب F-1، شاملاً نموذج I-20 ورسوم SEVIS والتحضير لمقابلة التأشيرة.",
    },
    applicationSteps: [
      { en: "Free consultation & profile assessment", ar: "استشارة مجانية وتقييم الملف" },
      { en: "University shortlisting & standardized test planning", ar: "اختيار الجامعات والتخطيط للاختبارات الموحدة" },
      { en: "Application & essay submission", ar: "تقديم الطلب والمقالات" },
      { en: "I-20 issuance", ar: "استخراج نموذج I-20" },
      { en: "F-1 visa interview preparation", ar: "التحضير لمقابلة تأشيرة F-1" },
    ],
  },
  {
    slug: "europe",
    name: { en: "Europe", ar: "أوروبا" },
    flagEmoji: "🇪🇺",
    heroSubtitle: {
      en: "Affordable, high-quality education across some of Europe's most dynamic cities.",
      ar: "تعليم عالي الجودة وبتكلفة معقولة في بعض أكثر مدن أوروبا حيوية.",
    },
    overview: {
      en: "From Germany to Ireland to the Netherlands, Europe offers low-cost or tuition-free programs taught in English, with rich cultural exposure.",
      ar: "من ألمانيا إلى أيرلندا إلى هولندا، تقدم أوروبا برامج منخفضة التكلفة أو مجانية تُدرّس باللغة الإنجليزية مع تجربة ثقافية غنية.",
    },
    universities: [
      "Dublin Business School (Ireland)",
      "IU International University (Germany)",
      "EU Business School (Spain/Germany/Switzerland)",
      "Vistula University (Poland)",
      "Rotterdam Business School (Netherlands)",
    ],
    popularPrograms: [
      { en: "International Business", ar: "الأعمال الدولية" },
      { en: "Data Science & AI", ar: "علوم البيانات والذكاء الاصطناعي" },
      { en: "Architecture", ar: "العمارة" },
      { en: "Hospitality Management", ar: "إدارة الضيافة" },
    ],
    admissionRequirements: [
      { en: "Recognised secondary or bachelor's qualification", ar: "شهادة ثانوية أو جامعية معترف بها" },
      { en: "English or local language proficiency test", ar: "اختبار كفاءة اللغة الإنجليزية أو المحلية" },
      { en: "Motivation letter", ar: "خطاب الدافع" },
      { en: "Proof of financial means", ar: "إثبات القدرة المالية" },
    ],
    visaGuidance: {
      en: "Our team explains country-specific Schengen and national student visa requirements, residence permits and health insurance.",
      ar: "يوضح فريقنا متطلبات تأشيرة شنغن الخاصة بكل دولة وتأشيرات الطلاب الوطنية وتصاريح الإقامة والتأمين الصحي.",
    },
    applicationSteps: [
      { en: "Free consultation & destination selection", ar: "استشارة مجانية واختيار الوجهة" },
      { en: "University & program shortlisting", ar: "اختيار قائمة الجامعات والبرامج" },
      { en: "Application submission", ar: "تقديم الطلب" },
      { en: "Offer & enrolment confirmation", ar: "تأكيد العرض والتسجيل" },
      { en: "Visa & residence permit application", ar: "طلب التأشيرة وتصريح الإقامة" },
    ],
  },
];

export function getCountryBySlug(slug: string) {
  return countries.find((c) => c.slug === slug);
}
