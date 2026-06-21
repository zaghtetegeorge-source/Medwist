import type { FaqItem, LT } from "./types";

export interface ExamStructureItem {
  skill: LT;
  description: LT;
}

export interface CambridgeExam {
  slug: string;
  name: LT;
  shortName: LT;
  tagline: LT;
  overview: LT;
  benefits: LT[];
  examStructure: ExamStructureItem[];
  results: LT;
  certification: LT;
  registrationProcess: LT[];
  faq: FaqItem[];
}

export const cambridgeExams: CambridgeExam[] = [
  {
    slug: "linguaskill",
    name: { en: "Cambridge Linguaskill", ar: "كامبردج لينجوا سكيل" },
    shortName: { en: "Linguaskill", ar: "لينجوا سكيل" },
    tagline: {
      en: "Fast, flexible and accurate English testing powered by AI marking.",
      ar: "اختبار إنجليزية سريع ومرن ودقيق بتصحيح مدعوم بالذكاء الاصطناعي.",
    },
    overview: {
      en: "Cambridge Linguaskill is an online English test developed by Cambridge English, combining computer adaptive testing with expert and AI marking to deliver results within days. It is designed for education and recruitment purposes and is trusted by institutions worldwide.",
      ar: "اختبار كامبردج لينجوا سكيل هو اختبار إنجليزية عبر الإنترنت طورته كامبردج الإنجليزية، يجمع بين الاختبار التكيفي بالحاسوب والتصحيح بواسطة خبراء وذكاء اصطناعي، مع نتائج تصدر في غضون أيام. صُمم لأغراض التعليم والتوظيف وتعتمده مؤسسات حول العالم.",
    },
    benefits: [
      { en: "Results in as little as 48 hours", ar: "نتائج في غضون 48 ساعة فقط" },
      { en: "Adaptive test that adjusts to the test taker's level", ar: "اختبار تكيفي يتلاءم مع مستوى المتقدم" },
      { en: "Recognised by universities, employers and institutions globally", ar: "معتمد من جامعات وأصحاب عمل ومؤسسات حول العالم" },
      { en: "Convenient computer-based testing at our authorised centre", ar: "اختبار مريح عبر الحاسوب في مركزنا المعتمد" },
    ],
    examStructure: [
      {
        skill: { en: "Reading & Listening", ar: "القراءة والاستماع" },
        description: {
          en: "A single adaptive test measuring both skills together, taking around 60 minutes.",
          ar: "اختبار تكيفي واحد يقيس المهارتين معاً، يستغرق نحو 60 دقيقة.",
        },
      },
      {
        skill: { en: "Writing", ar: "الكتابة" },
        description: {
          en: "Two tasks assessing your ability to write clearly and accurately for different purposes.",
          ar: "مهمتان تقيّمان قدرتك على الكتابة بوضوح ودقة لأغراض مختلفة.",
        },
      },
      {
        skill: { en: "Speaking", ar: "التحدث" },
        description: {
          en: "A short recorded speaking test assessing fluency, pronunciation and range of language.",
          ar: "اختبار تحدث قصير مسجّل يقيّم الطلاقة والنطق وتنوع اللغة.",
        },
      },
    ],
    results: {
      en: "Results are reported on the Cambridge English Scale, with a clear breakdown per skill and an overall CEFR level (A1–C2), available through your secure online account.",
      ar: "تُعرض النتائج وفق سلم كامبردج الإنجليزي، مع تفصيل واضح لكل مهارة ومستوى عام وفق إطار CEFR (من A1 إلى C2)، عبر حسابك الإلكتروني الآمن.",
    },
    certification: {
      en: "Successful candidates receive an official Cambridge Linguaskill report, accepted by institutions and employers as proof of English proficiency.",
      ar: "يحصل الناجحون على تقرير رسمي من كامبردج لينجوا سكيل، معتمد من المؤسسات وأصحاب العمل كدليل على الكفاءة في اللغة الإنجليزية.",
    },
    registrationProcess: [
      { en: "Contact our team to confirm eligibility and test dates", ar: "تواصل مع فريقنا للتأكد من الأهلية ومواعيد الاختبار" },
      { en: "Complete the registration form and submit ID", ar: "أكمل نموذج التسجيل وقدّم الهوية" },
      { en: "Pay the exam fee and receive confirmation", ar: "دفع رسوم الاختبار واستلام التأكيد" },
      { en: "Sit the test at our authorised centre", ar: "أداء الاختبار في مركزنا المعتمد" },
      { en: "Receive your results within days", ar: "استلام النتائج في غضون أيام" },
    ],
    faq: [
      {
        question: { en: "How long does Linguaskill take?", ar: "كم تستغرق مدة اختبار لينجوا سكيل؟" },
        answer: {
          en: "The full test (Reading, Listening, Writing and Speaking) typically takes around 2 hours, depending on the modules selected.",
          ar: "يستغرق الاختبار الكامل (القراءة والاستماع والكتابة والتحدث) نحو ساعتين تقريباً، حسب الوحدات المختارة.",
        },
      },
      {
        question: { en: "Can I take Linguaskill modules separately?", ar: "هل يمكن أداء وحدات لينجوا سكيل بشكل منفصل؟" },
        answer: {
          en: "Yes, institutions can choose to test specific skills only, such as Reading & Listening only, depending on the purpose of the test.",
          ar: "نعم، يمكن للمؤسسات اختيار اختبار مهارات معينة فقط، مثل القراءة والاستماع فقط، حسب الغرض من الاختبار.",
        },
      },
      {
        question: { en: "Is Linguaskill accepted by universities?", ar: "هل تعتمد الجامعات اختبار لينجوا سكيل؟" },
        answer: {
          en: "Many institutions accept Linguaskill for placement and admissions purposes. We recommend confirming acceptance with your target institution.",
          ar: "تعتمد العديد من المؤسسات لينجوا سكيل لأغراض التصنيف والقبول. نوصي بالتأكد من قبوله لدى المؤسسة المستهدفة.",
        },
      },
    ],
  },
  {
    slug: "english-skills-test",
    name: { en: "Cambridge English Skills Test", ar: "اختبار كامبردج لمهارات الإنجليزية" },
    shortName: { en: "Skills Test", ar: "اختبار المهارات" },
    tagline: {
      en: "A practical assessment of real-world English skills for study and work.",
      ar: "تقييم عملي لمهارات اللغة الإنجليزية الحقيقية للدراسة والعمل.",
    },
    overview: {
      en: "The Cambridge English Skills Test evaluates practical communication skills across all four core competencies, providing a clear, reliable picture of a candidate's everyday English ability.",
      ar: "يقيّم اختبار كامبردج لمهارات الإنجليزية مهارات التواصل العملية في الكفاءات الأساسية الأربع، مقدماً صورة واضحة وموثوقة لقدرة المتقدم على استخدام الإنجليزية في الحياة اليومية.",
    },
    benefits: [
      { en: "Clear, practical assessment of everyday English", ar: "تقييم واضح وعملي للإنجليزية اليومية" },
      { en: "Suitable for students, jobseekers and professionals", ar: "مناسب للطلاب والباحثين عن عمل والمهنيين" },
      { en: "Backed by Cambridge's globally trusted assessment standards", ar: "مدعوم بمعايير كامبردج الموثوقة عالمياً في التقييم" },
      { en: "Fast turnaround with detailed skill-level feedback", ar: "نتائج سريعة مع ملاحظات تفصيلية لكل مهارة" },
    ],
    examStructure: [
      {
        skill: { en: "Reading", ar: "القراءة" },
        description: {
          en: "Comprehension tasks based on everyday and professional texts.",
          ar: "مهام فهم قائمة على نصوص يومية ومهنية.",
        },
      },
      {
        skill: { en: "Listening", ar: "الاستماع" },
        description: {
          en: "Tasks based on conversations, announcements and short talks.",
          ar: "مهام قائمة على محادثات وإعلانات وحوارات قصيرة.",
        },
      },
      {
        skill: { en: "Writing", ar: "الكتابة" },
        description: {
          en: "Short and extended writing tasks reflecting real-life communication needs.",
          ar: "مهام كتابة قصيرة وطويلة تعكس احتياجات التواصل في الحياة الواقعية.",
        },
      },
      {
        skill: { en: "Speaking", ar: "التحدث" },
        description: {
          en: "An interactive speaking assessment evaluating fluency and interaction skills.",
          ar: "تقييم تحدث تفاعلي يقيّم الطلاقة ومهارات التفاعل.",
        },
      },
    ],
    results: {
      en: "Candidates receive a detailed results report per skill with an overall CEFR-aligned level, issued shortly after the test.",
      ar: "يحصل المتقدمون على تقرير نتائج تفصيلي لكل مهارة مع مستوى عام متوافق مع CEFR، يصدر بعد الاختبار بفترة قصيرة.",
    },
    certification: {
      en: "Successful candidates receive an official Cambridge certificate recognised by employers and institutions across the region.",
      ar: "يحصل الناجحون على شهادة كامبردج رسمية معتمدة من أصحاب العمل والمؤسسات في المنطقة.",
    },
    registrationProcess: [
      { en: "Speak to our team about your goals and eligibility", ar: "تحدث مع فريقنا عن أهدافك وأهليتك" },
      { en: "Submit the registration form with valid ID", ar: "قدّم نموذج التسجيل مع هوية سارية" },
      { en: "Pay the exam fee and choose your test date", ar: "دفع رسوم الاختبار واختيار تاريخ الاختبار" },
      { en: "Sit the test at our authorised Cambridge centre", ar: "أداء الاختبار في مركز كامبردج المعتمد لدينا" },
      { en: "Receive your official results and certificate", ar: "استلام النتائج الرسمية والشهادة" },
    ],
    faq: [
      {
        question: { en: "Who should take the Cambridge English Skills Test?", ar: "لمن يُنصح بأداء اختبار كامبردج لمهارات الإنجليزية؟" },
        answer: {
          en: "It's ideal for students, jobseekers and professionals who need a reliable, practical assessment of their English skills.",
          ar: "هو مناسب للطلاب والباحثين عن عمل والمهنيين الذين يحتاجون تقييماً عملياً وموثوقاً لمهاراتهم في الإنجليزية.",
        },
      },
      {
        question: { en: "How is the test different from Linguaskill?", ar: "ما الفرق بين هذا الاختبار وLinguaskill؟" },
        answer: {
          en: "The Skills Test focuses on practical, everyday communication, while Linguaskill uses adaptive computer testing often used for placement and admissions.",
          ar: "يركز اختبار المهارات على التواصل العملي اليومي، بينما يستخدم Linguaskill اختباراً تكيفياً بالحاسوب يُستخدم غالباً للتصنيف والقبول.",
        },
      },
      {
        question: { en: "How long is the certificate valid?", ar: "ما هي مدة صلاحية الشهادة؟" },
        answer: {
          en: "Most institutions and employers accept results for up to two years, though this can vary — we recommend checking with your target institution.",
          ar: "تقبل معظم المؤسسات وأصحاب العمل النتائج لمدة تصل إلى سنتين، وقد يختلف ذلك، لذا نوصي بالتأكد من المؤسسة المستهدفة.",
        },
      },
    ],
  },
];

export function getCambridgeExamBySlug(slug: string) {
  return cambridgeExams.find((e) => e.slug === slug);
}
