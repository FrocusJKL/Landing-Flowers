import { site } from "@/constants/site";

export function getWhatsAppUrl(message: string): string {
  const recipient = site.whatsappNumber ? `/${site.whatsappNumber}` : "/";
  return `https://wa.me${recipient}?text=${encodeURIComponent(message)}`;
}
