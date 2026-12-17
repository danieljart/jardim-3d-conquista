export const WHATSAPP_NUMBER = "5511949723280";
export const WHATSAPP_DISPLAY = "+55 11 94972-3280";
export const INSTAGRAM_HANDLE = "@danieljardim.ai";
export const INSTAGRAM_URL = "https://www.instagram.com/danieljardim.ai/";
export const CONTACT_EMAIL = "ddedesign1809@gmail.com";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
