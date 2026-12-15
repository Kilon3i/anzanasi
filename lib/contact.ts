export const CONTACT_EMAIL = 'info@anzanasi.co.ke'
export const CONTACT_PHONE = '+254701256008'
export const WHATSAPP_PHONE = '254701256008'

export const getWhatsAppUrl = (message: string) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`
