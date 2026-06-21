import type { LT } from "./types";

export interface TrainingCategory {
  slug: string;
  name: LT;
  description: LT;
  icon: string;
  courses: LT[];
}

export const trainingCategories: TrainingCategory[] = [
  {
    slug: "business",
    name: { en: "Business", ar: "الأعمال" },
    description: {
      en: "Foundational and advanced business skills for professionals at every level.",
      ar: "مهارات أعمال أساسية ومتقدمة للمهنيين في كل المستويات.",
    },
    icon: "Briefcase",
    courses: [
      { en: "Business Fundamentals", ar: "أساسيات الأعمال" },
      { en: "Strategic Planning", ar: "التخطيط الاستراتيجي" },
      { en: "Financial Literacy for Managers", ar: "المعرفة المالية للمدراء" },
    ],
  },
  {
    slug: "leadership",
    name: { en: "Leadership", ar: "القيادة" },
    description: {
      en: "Develop the mindset and skills to lead teams and drive organisational change.",
      ar: "طوّر العقلية والمهارات اللازمة لقيادة الفرق وتحقيق التغيير في المؤسسات.",
    },
    icon: "Crown",
    courses: [
      { en: "Leadership Essentials", ar: "أساسيات القيادة" },
      { en: "Strategic Leadership", ar: "القيادة الاستراتيجية" },
      { en: "Leading High-Performance Teams", ar: "قيادة فرق العمل عالية الأداء" },
    ],
  },
  {
    slug: "management",
    name: { en: "Management", ar: "الإدارة" },
    description: {
      en: "Practical management training covering operations, people and performance.",
      ar: "تدريب إداري عملي يغطي العمليات والأفراد والأداء.",
    },
    icon: "ClipboardList",
    courses: [
      { en: "Management Essentials", ar: "أساسيات الإدارة" },
      { en: "Performance Management", ar: "إدارة الأداء" },
      { en: "Operations Management", ar: "إدارة العمليات" },
    ],
  },
  {
    slug: "human-resources",
    name: { en: "Human Resources", ar: "الموارد البشرية" },
    description: {
      en: "Modern HR practices from recruitment to talent development and compliance.",
      ar: "ممارسات حديثة في الموارد البشرية من التوظيف إلى تطوير المواهب والامتثال.",
    },
    icon: "Users",
    courses: [
      { en: "HR Management Certificate", ar: "شهادة إدارة الموارد البشرية" },
      { en: "Talent Acquisition", ar: "استقطاب المواهب" },
      { en: "Performance & Rewards", ar: "الأداء والمكافآت" },
    ],
  },
  {
    slug: "customer-service",
    name: { en: "Customer Service", ar: "خدمة العملاء" },
    description: {
      en: "Build world-class customer experience skills for service-driven teams.",
      ar: "بناء مهارات تجربة عملاء عالمية المستوى للفرق الخدمية.",
    },
    icon: "Headset",
    courses: [
      { en: "Customer Service Excellence", ar: "التميز في خدمة العملاء" },
      { en: "Handling Difficult Customers", ar: "التعامل مع العملاء الصعبين" },
      { en: "Customer Experience Strategy", ar: "استراتيجية تجربة العميل" },
    ],
  },
  {
    slug: "microsoft",
    name: { en: "Microsoft", ar: "مايكروسوفت" },
    description: {
      en: "Official Microsoft certification training across Office, Azure and Power Platform.",
      ar: "تدريب رسمي لشهادات مايكروسوفت في Office وAzure ومنصة Power Platform.",
    },
    icon: "AppWindow",
    courses: [
      { en: "Microsoft Office Specialist (MOS)", ar: "اختصاصي مايكروسوفت أوفيس (MOS)" },
      { en: "Microsoft Azure Fundamentals", ar: "أساسيات مايكروسوفت أزور" },
      { en: "Power BI for Business", ar: "Power BI للأعمال" },
    ],
  },
  {
    slug: "cisco",
    name: { en: "Cisco", ar: "سيسكو" },
    description: {
      en: "Networking and IT infrastructure training aligned with Cisco certification tracks.",
      ar: "تدريب في الشبكات والبنية التقنية متوافق مع مسارات شهادات سيسكو.",
    },
    icon: "Network",
    courses: [
      { en: "CCNA Preparation", ar: "التحضير لشهادة CCNA" },
      { en: "Network Security Fundamentals", ar: "أساسيات أمن الشبكات" },
      { en: "IT Essentials", ar: "أساسيات تقنية المعلومات" },
    ],
  },
  {
    slug: "project-management",
    name: { en: "Project Management", ar: "إدارة المشاريع" },
    description: {
      en: "Globally recognised project management methodologies and certifications.",
      ar: "منهجيات وشهادات إدارة مشاريع معترف بها عالمياً.",
    },
    icon: "GanttChartSquare",
    courses: [
      { en: "PMP Exam Preparation", ar: "التحضير لشهادة PMP" },
      { en: "Agile & Scrum Fundamentals", ar: "أساسيات أجايل وسكرم" },
      { en: "Project Risk Management", ar: "إدارة مخاطر المشاريع" },
    ],
  },
  {
    slug: "digital-skills",
    name: { en: "Digital Skills", ar: "المهارات الرقمية" },
    description: {
      en: "Future-ready digital skills including marketing, data and digital transformation.",
      ar: "مهارات رقمية مستقبلية تشمل التسويق والبيانات والتحول الرقمي.",
    },
    icon: "Laptop",
    courses: [
      { en: "Digital Marketing Certificate", ar: "شهادة التسويق الرقمي" },
      { en: "Data Analysis Fundamentals", ar: "أساسيات تحليل البيانات" },
      { en: "Digital Transformation Strategy", ar: "استراتيجية التحول الرقمي" },
    ],
  },
  {
    slug: "professional-development",
    name: { en: "Professional Development", ar: "التطوير المهني" },
    description: {
      en: "Soft skills and career-readiness training to help professionals stand out.",
      ar: "تدريب على المهارات الشخصية والجاهزية المهنية لتمييز المتخصصين في سوق العمل.",
    },
    icon: "TrendingUp",
    courses: [
      { en: "Communication Skills", ar: "مهارات التواصل" },
      { en: "Time & Productivity Management", ar: "إدارة الوقت والإنتاجية" },
      { en: "Career Readiness Program", ar: "برنامج الجاهزية المهنية" },
    ],
  },
];

export function getTrainingCategoryBySlug(slug: string) {
  return trainingCategories.find((c) => c.slug === slug);
}
