// Numéro WhatsApp au format international (243, sans le 0 initial)
export const WHATSAPP_NUMBER = "243849676676";

export const whatsappUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
