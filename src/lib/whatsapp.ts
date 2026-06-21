import { siteConfig } from "./site-config";

export function buildWhatsAppLink(message?: string): string {
  const text = message
    ? `?text=${encodeURIComponent(message)}`
    : "";
  return `https://wa.me/${siteConfig.whatsappNumber}${text}`;
}

export function buildServiceInquiryMessage(serviceName: string, locale: "en" | "ar"): string {
  if (locale === "ar") {
    return `مرحباً، أنا مهتم بخدمة ${serviceName}.`;
  }
  return `Hello, I am interested in ${serviceName}.`;
}
