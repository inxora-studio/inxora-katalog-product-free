import { getWhatsAppUrl } from "./contact.ts";

/**
 * Mengembalikan tautan WhatsApp, atau null bila tombol harus memakai pratinjau
 * (mode demo atau nomor belum diisi).
 */
export function getOrderUrl(
  contact: { demo: boolean; whatsapp: string },
  message: string,
): string | null {
  if (contact.demo) return null;
  return getWhatsAppUrl(contact.whatsapp, message);
}

export function getInquiryMessage(
  businessName: string,
  product?: { name: string; price?: string },
): string {
  if (!product) {
    return `Halo ${businessName}, saya ingin bertanya tentang koleksi jam tangan yang tersedia.`;
  }
  const price = product.price ? ` (${product.price})` : "";
  return `Halo ${businessName}, saya tertarik dengan ${product.name}${price}. Apakah masih tersedia?`;
}
