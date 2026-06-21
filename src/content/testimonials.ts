import type { LT } from "./types";

export interface Testimonial {
  name: string;
  role: LT;
  quote: LT;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sara Al Mansoori",
    role: { en: "Bachelor's Student, UK", ar: "طالبة بكالوريوس، المملكة المتحدة" },
    quote: {
      en: "Midwest made the entire UK application process simple. My advisor was always available and genuinely cared about finding the right fit for me.",
      ar: "سهّلت ميدويست كامل إجراءات التقديم للمملكة المتحدة. كانت مستشارتي متواجدة دائماً وحريصة بصدق على إيجاد الخيار المناسب لي.",
    },
    rating: 5,
  },
  {
    name: "Omar Khalil",
    role: { en: "Master's Student, Canada", ar: "طالب ماجستير، كندا" },
    quote: {
      en: "From choosing a university to getting my study permit, the team guided me step by step. I couldn't have done it without them.",
      ar: "من اختيار الجامعة وحتى استخراج رخصة الدراسة، رافقني الفريق خطوة بخطوة. لم كان لأحقق ذلك بدونهم.",
    },
    rating: 5,
  },
  {
    name: "Lina Haddad",
    role: { en: "Cambridge Linguaskill Candidate", ar: "متقدمة لاختبار كامبردج لينجوا سكيل" },
    quote: {
      en: "The exam preparation support was excellent and I got my results in just two days. Highly professional team.",
      ar: "كان دعم التحضير للاختبار ممتازاً وحصلت على نتيجتي في يومين فقط. فريق محترف جداً.",
    },
    rating: 5,
  },
  {
    name: "Yousef Saeed",
    role: { en: "PMP Certification, Training Programs", ar: "شهادة PMP، البرامج التدريبية" },
    quote: {
      en: "The PMP training was practical and well structured. I passed my certification exam on the first attempt.",
      ar: "كان تدريب PMP عملياً ومنظماً بشكل جيد. نجحت في اختبار الشهادة من المحاولة الأولى.",
    },
    rating: 5,
  },
  {
    name: "Maya Abdullah",
    role: { en: "Bachelor's Student, Australia", ar: "طالبة بكالوريوس، أستراليا" },
    quote: {
      en: "I appreciated how transparent Midwest was about costs, timelines and requirements from day one.",
      ar: "أقدّر شفافية ميدويست بشأن التكاليف والمواعيد والمتطلبات منذ اليوم الأول.",
    },
    rating: 4,
  },
  {
    name: "Khalid Rahman",
    role: { en: "TOEFL Candidate", ar: "متقدم لاختبار TOEFL" },
    quote: {
      en: "Great structured preparation sessions that helped me reach the score I needed for my US application.",
      ar: "جلسات تحضير منظمة جداً ساعدتني في تحقيق الدرجة التي احتجتها للتقديم في أمريكا.",
    },
    rating: 5,
  },
];
