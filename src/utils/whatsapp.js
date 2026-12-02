/**
 * Builds a click-to-chat WhatsApp link.
 * number: international format with no + or spaces, e.g. '254700000000'
 * message: optional text to prefill (it is URL-encoded here)
 */
export function buildWhatsAppUrl(number, message = '') {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}