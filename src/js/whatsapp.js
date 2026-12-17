import { formatPrice } from './menuHelper';

/**
 * Gets and normalizes the WhatsApp phone number from environment variables.
 * @returns {string} Normalized WhatsApp digits (e.g., '573165179537')
 */
export function getWhatsAppNumber() {
  const envNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
  if (!envNumber) return '573165179537';
  const cleaned = String(envNumber).replace(/[^0-9]/g, '');
  return cleaned || '573165179537';
}

function createWhatsAppLink(text) {
  const number = getWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export function getWhatsAppGeneralLink() {
  const text =
    '¡Hola San Diego! Me gustaría recibir más información sobre el restaurante y finca, y realizar una reserva.';
  return createWhatsAppLink(text);
}

/**
 * Generates a WhatsApp link to order a specific dish and optional variant.
 */
export function getWhatsAppDishLink(dishName, price, variantLabel) {
  const formattedPrice = typeof price === 'number' ? formatPrice(price) : price;
  const suffix = variantLabel && variantLabel !== 'Estándar' ? ` (${variantLabel})` : '';
  const text = `¡Hola San Diego! Me interesa ordenar el plato del menú: *${dishName}${suffix}* (precio: ${formattedPrice}). ¿Me podrían confirmar disponibilidad y el proceso de pedido?`;
  return createWhatsAppLink(text);
}

export function getWhatsAppInstallationLink(installationName) {
  const text = `¡Hola San Diego! Me gustaría consultar disponibilidad y tarifas para reservar la instalación: *${installationName}*. ¡Muchas gracias!`;
  return createWhatsAppLink(text);
}

/**
 * Formats a multi-item order message for WhatsApp.
 */
export function formatCartWhatsAppMessage(items, details = {}) {
  const { customerName = '', orderType = 'Mesa en el restaurante', notes = '' } = details;
  const lines = ['¡Hola San Diego! Quisiera hacer el siguiente pedido:', ''];

  let total = 0;
  for (const item of items) {
    const qty = Math.max(1, Number(item.quantity) || 1);
    const unit = Number(item.unitPrice) || 0;
    const lineTotal = qty * unit;
    total += lineTotal;
    const variantPart = item.variantLabel ? ` (${item.variantLabel})` : '';
    lines.push(`• ${qty}x ${item.name}${variantPart} — ${formatPrice(lineTotal)}`);
  }

  lines.push('', `*Total estimado:* ${formatPrice(total)}`);
  if (orderType) lines.push(`*Modalidad:* ${orderType}`);
  if (customerName.trim()) lines.push(`*Nombre:* ${customerName.trim()}`);
  if (notes.trim()) lines.push(`*Notas:* ${notes.trim()}`);
  lines.push('', '¿Me confirman disponibilidad por favor?');

  return lines.join('\n');
}

export function getWhatsAppCartLink(items, details = {}) {
  return createWhatsAppLink(formatCartWhatsAppMessage(items, details));
}
