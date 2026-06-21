import type { LT } from "./types";

export interface Accreditation {
  name: string;
  description: LT;
  icon: string;
}

export const accreditations: Accreditation[] = [
  {
    name: "Cambridge Assessment English",
    description: { en: "Authorised Cambridge Exam Centre", ar: "مركز معتمد لاختبارات كامبردج" },
    icon: "BadgeCheck",
  },
  {
    name: "PMI – Project Management Institute",
    description: { en: "Authorised training partner", ar: "شريك تدريب معتمد" },
    icon: "ShieldCheck",
  },
  {
    name: "Microsoft Learning Partner",
    description: { en: "Certified training delivery partner", ar: "شريك معتمد لتقديم التدريب" },
    icon: "AppWindow",
  },
  {
    name: "Cisco Networking Academy",
    description: { en: "Authorised training centre", ar: "مركز تدريب معتمد" },
    icon: "Network",
  },
];
