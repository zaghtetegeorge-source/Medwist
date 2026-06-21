import type { LT } from "./types";

export interface BlogPost {
  slug: string;
  title: LT;
  excerpt: LT;
  category: LT;
  date: string;
  readTimeMinutes: number;
  icon: string;
  content: LT[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "best-universities-in-uk",
    title: { en: "Best Universities in the UK for International Students", ar: "أفضل الجامعات في المملكة المتحدة للطلاب الدوليين" },
    excerpt: {
      en: "A practical look at top UK universities, their strengths and what international students should consider.",
      ar: "نظرة عملية على أفضل الجامعات البريطانية، نقاط قوتها وما يجب أن يأخذه الطلاب الدوليون بعين الاعتبار.",
    },
    category: { en: "Study Abroad", ar: "الدراسة في الخارج" },
    date: "2026-01-12",
    readTimeMinutes: 6,
    icon: "GraduationCap",
    content: [
      {
        en: "Choosing the right university in the UK depends on more than rankings alone — location, program strength, cost of living and post-study work options all matter.",
        ar: "يعتمد اختيار الجامعة المناسبة في المملكة المتحدة على أكثر من التصنيف فقط — الموقع وقوة البرنامج وتكلفة المعيشة وخيارات العمل بعد الدراسة جميعها عوامل مهمة.",
      },
      {
        en: "Cities like Manchester and Leeds offer strong programs at a lower cost of living than London, while still providing excellent career opportunities.",
        ar: "تقدم مدن مثل مانشستر وليدز برامج قوية بتكلفة معيشة أقل من لندن، مع توفير فرص مهنية ممتازة.",
      },
      {
        en: "Our advisors assess your academic profile, budget and career goals to recommend universities that genuinely fit — not just the most well-known names.",
        ar: "يقيّم مستشارونا ملفك الأكاديمي وميزانيتك وأهدافك المهنية لترشيح جامعات تناسبك حقاً — لا الأسماء الأكثر شهرة فقط.",
      },
    ],
  },
  {
    slug: "study-abroad-guide",
    title: { en: "The Complete Study Abroad Guide", ar: "الدليل الشامل للدراسة في الخارج" },
    excerpt: {
      en: "Everything you need to know before starting your study abroad journey, from planning to arrival.",
      ar: "كل ما تحتاج معرفته قبل بدء رحلة دراستك في الخارج، من التخطيط إلى الوصول.",
    },
    category: { en: "Study Abroad", ar: "الدراسة في الخارج" },
    date: "2026-02-03",
    readTimeMinutes: 8,
    icon: "Globe",
    content: [
      {
        en: "Studying abroad is a life-changing decision. The earlier you start planning, the more options you'll have for universities, scholarships and visa processing time.",
        ar: "الدراسة في الخارج قرار يغيّر مسار الحياة. كلما بدأت التخطيط مبكراً، زادت خياراتك من الجامعات والمنح ومدة معالجة التأشيرة.",
      },
      {
        en: "Start with a clear goal: country, field of study and budget. From there, a consultant can help shortlist realistic options.",
        ar: "ابدأ بهدف واضح: الدولة وتخصص الدراسة والميزانية. من هناك، يمكن للمستشار مساعدتك في اختيار قائمة واقعية من الخيارات.",
      },
      {
        en: "Don't underestimate the visa and pre-departure stage — having a checklist for documents, accommodation and travel makes the transition far smoother.",
        ar: "لا تستهين بمرحلة التأشيرة وما قبل السفر — وجود قائمة تحقق للمستندات والسكن والسفر يجعل الانتقال أكثر سلاسة.",
      },
    ],
  },
  {
    slug: "student-visa-guide",
    title: { en: "Student Visa Guide: What You Need to Know", ar: "دليل تأشيرة الطالب: ما تحتاج معرفته" },
    excerpt: {
      en: "A breakdown of common student visa requirements across the UK, Canada, Australia and the US.",
      ar: "شرح لأهم متطلبات تأشيرة الطالب في المملكة المتحدة وكندا وأستراليا والولايات المتحدة.",
    },
    category: { en: "Visa Guidance", ar: "إرشاد التأشيرات" },
    date: "2026-02-20",
    readTimeMinutes: 7,
    icon: "ShieldCheck",
    content: [
      {
        en: "While every country has its own student visa system, most require proof of admission, financial capacity, and English proficiency.",
        ar: "بينما يختلف نظام تأشيرة الطالب من دولة لأخرى، تتطلب معظم الدول إثبات القبول والقدرة المالية وكفاءة اللغة الإنجليزية.",
      },
      {
        en: "Financial documentation is often the most time-consuming part — start gathering bank statements and sponsorship letters early.",
        ar: "غالباً ما تكون المستندات المالية الجزء الذي يستغرق وقتاً أطول — ابدأ بجمع كشوف الحسابات وخطابات الكفالة مبكراً.",
      },
      {
        en: "Our student services team prepares you for visa interviews and reviews your documents before submission to reduce the risk of refusal.",
        ar: "يجهّزك فريق خدمات الطلاب لدينا لمقابلات التأشيرة ويراجع مستنداتك قبل التقديم لتقليل مخاطر الرفض.",
      },
    ],
  },
  {
    slug: "ielts-vs-linguaskill",
    title: { en: "IELTS vs Cambridge Linguaskill: Which Should You Take?", ar: "IELTS مقابل كامبردج لينجوا سكيل: أي اختبار تختار؟" },
    excerpt: {
      en: "Comparing two popular English proficiency tests to help you choose the right one for your goals.",
      ar: "مقارنة بين اختبارين شائعين لكفاءة اللغة الإنجليزية لمساعدتك على اختيار الأنسب لأهدافك.",
    },
    category: { en: "International Exams", ar: "الاختبارات الدولية" },
    date: "2026-03-05",
    readTimeMinutes: 5,
    icon: "Scale",
    content: [
      {
        en: "IELTS is a paper or computer-based test widely used for university admissions and immigration, with results in around 5-13 days.",
        ar: "اختبار IELTS هو اختبار ورقي أو عبر الحاسوب يُستخدم بشكل واسع للقبول الجامعي والهجرة، وتصدر نتائجه في غضون 5 إلى 13 يوماً.",
      },
      {
        en: "Cambridge Linguaskill is fully online, adaptive and can return results in as little as 48 hours, making it ideal for placement and fast-turnaround needs.",
        ar: "اختبار كامبردج لينجوا سكيل إلكتروني بالكامل وتكيفي ويمكن أن تصدر نتائجه في 48 ساعة فقط، مما يجعله مثالياً للتصنيف والاحتياجات السريعة.",
      },
      {
        en: "The right choice depends on what your target institution accepts — our advisors can confirm this and guide your registration.",
        ar: "يعتمد الاختيار الصحيح على ما تقبله المؤسسة المستهدفة — يمكن لمستشارينا التأكد من ذلك وإرشادك في التسجيل.",
      },
    ],
  },
  {
    slug: "university-admission-tips",
    title: { en: "10 Tips to Strengthen Your University Admission Application", ar: "10 نصائح لتقوية طلب القبول الجامعي" },
    excerpt: {
      en: "Practical advice to help your application stand out to admissions committees.",
      ar: "نصائح عملية تساعد طلبك على التميز أمام لجان القبول.",
    },
    category: { en: "University Admissions", ar: "القبول الجامعي" },
    date: "2026-03-18",
    readTimeMinutes: 6,
    icon: "ClipboardCheck",
    content: [
      {
        en: "A strong personal statement tells a clear, honest story about your motivation and goals — avoid generic statements that could apply to anyone.",
        ar: "البيان الشخصي القوي يروي قصة واضحة وصادقة عن دافعك وأهدافك — تجنب العبارات العامة التي يمكن أن تنطبق على أي شخص.",
      },
      {
        en: "Apply early. Many universities operate on a rolling admissions basis, and popular programs fill up quickly.",
        ar: "قدّم طلبك مبكراً. تعمل العديد من الجامعات بنظام القبول المستمر، وتمتلئ البرامج الشهيرة بسرعة.",
      },
      {
        en: "Tailor your recommendation letters — ask referees who know your work well and can speak to specific strengths relevant to your chosen program.",
        ar: "خصّص خطابات التوصية — اطلبها من أشخاص يعرفون عملك جيداً ويمكنهم الحديث عن نقاط قوة محددة تتعلق ببرنامجك المختار.",
      },
    ],
  },
  {
    slug: "training-certifications-career-impact",
    title: { en: "How Professional Certifications Accelerate Your Career", ar: "كيف تسرّع الشهادات المهنية مسارك الوظيفي" },
    excerpt: {
      en: "Why investing in recognised training programs like PMP, Microsoft or Cisco pays off long-term.",
      ar: "لماذا يُجدي الاستثمار في برامج تدريبية معتمدة مثل PMP أو مايكروسوفت أو سيسكو على المدى الطويل.",
    },
    category: { en: "Training Programs", ar: "البرامج التدريبية" },
    date: "2026-04-02",
    readTimeMinutes: 5,
    icon: "Award",
    content: [
      {
        en: "Recognised certifications signal credibility to employers and can directly influence hiring and promotion decisions.",
        ar: "الشهادات المعتمدة تعطي مصداقية أمام أصحاب العمل وتؤثر بشكل مباشر على قرارات التوظيف والترقية.",
      },
      {
        en: "Programs like PMP, Cisco's CCNA and Microsoft certifications are globally recognised across industries, not limited to one region or sector.",
        ar: "برامج مثل PMP وCCNA من سيسكو وشهادات مايكروسوفت معترف بها عالمياً في مختلف الصناعات، وليست محصورة بمنطقة أو قطاع واحد.",
      },
      {
        en: "Our training advisors help you choose a certification path aligned with your current role and where you want to be in the next five years.",
        ar: "يساعدك مستشارو التدريب لدينا في اختيار مسار شهادات يتوافق مع دورك الحالي وما تطمح إليه في الخمس سنوات القادمة.",
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
