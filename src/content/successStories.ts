import type { LT } from "./types";

export interface SuccessStory {
  slug: string;
  name: string;
  university: string;
  country: LT;
  program: LT;
  testimonial: LT;
}

export const successStories: SuccessStory[] = [
  {
    slug: "sara-al-mansoori",
    name: "Sara Al Mansoori",
    university: "University of Manchester",
    country: { en: "United Kingdom", ar: "المملكة المتحدة" },
    program: { en: "BSc Business Management", ar: "بكالوريوس إدارة الأعمال" },
    testimonial: {
      en: "Midwest helped me secure admission and a scholarship offer within weeks. I'm grateful for their support throughout.",
      ar: "ساعدتني ميدويست في الحصول على القبول وعرض منحة دراسية خلال أسابيع. أشكرهم على دعمهم المستمر.",
    },
  },
  {
    slug: "omar-khalil",
    name: "Omar Khalil",
    university: "Conestoga College",
    country: { en: "Canada", ar: "كندا" },
    program: { en: "Postgraduate Diploma, IT", ar: "دبلوم عالٍ، تقنية المعلومات" },
    testimonial: {
      en: "The visa process felt overwhelming until Midwest broke it down into clear, manageable steps.",
      ar: "كانت إجراءات التأشيرة تبدو معقدة حتى قسّمتها ميدويست إلى خطوات واضحة وسهلة.",
    },
  },
  {
    slug: "maya-abdullah",
    name: "Maya Abdullah",
    university: "Victoria University",
    country: { en: "Australia", ar: "أستراليا" },
    program: { en: "Bachelor of Nursing", ar: "بكالوريوس التمريض" },
    testimonial: {
      en: "I now study at one of Australia's leading universities thanks to Midwest's guidance and encouragement.",
      ar: "أدرس الآن في واحدة من أرقى الجامعات الأسترالية بفضل توجيه وتشجيع ميدويست.",
    },
  },
  {
    slug: "yousef-saeed",
    name: "Yousef Saeed",
    university: "Southern New Hampshire University",
    country: { en: "United States", ar: "الولايات المتحدة الأمريكية" },
    program: { en: "MBA", ar: "ماجستير إدارة الأعمال" },
    testimonial: {
      en: "From SAT prep to visa interview practice, every step of my US journey was supported by the Midwest team.",
      ar: "من التحضير لاختبار SAT إلى التدرّب على مقابلة التأشيرة، رافقني فريق ميدويست في كل خطوة من رحلتي الأمريكية.",
    },
  },
  {
    slug: "lina-haddad",
    name: "Lina Haddad",
    university: "Dublin Business School",
    country: { en: "Europe", ar: "أوروبا" },
    program: { en: "MSc Marketing", ar: "ماجستير التسويق" },
    testimonial: {
      en: "Studying in Europe felt within reach once Midwest explained the visa and budget options clearly.",
      ar: "بدت الدراسة في أوروبا متاحة بعد أن أوضحت ميدويست خيارات التأشيرة والميزانية بشكل واضح.",
    },
  },
  {
    slug: "khalid-rahman",
    name: "Khalid Rahman",
    university: "Cardiff Metropolitan University",
    country: { en: "United Kingdom", ar: "المملكة المتحدة" },
    program: { en: "MSc Project Management", ar: "ماجستير إدارة المشاريع" },
    testimonial: {
      en: "Midwest's consultants understood my goals and matched me with a program that truly fit my career path.",
      ar: "فهم مستشارو ميدويست أهدافي ورشّحوا لي برنامجاً يناسب مساري المهني بشكل حقيقي.",
    },
  },
];
