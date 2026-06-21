import type { LocalizedText } from "@/lib/i18n/config";

export type LT = LocalizedText;

export interface FaqItem {
  question: LT;
  answer: LT;
}
