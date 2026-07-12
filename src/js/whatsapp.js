/**
 * Logic for WhatsApp API links integration
 */

/**
 * Gets and normalizes the WhatsApp phone number from environment variables
 * @returns {string} Normalized WhatsApp number (digits only, e.g., '573000000000')
 */
export function getWhatsAppNumber() {
  const envNumber = import.meta.env.VITE_WHATSAPP_NUMBER;
  if (!envNumber) return '573000000000';
  
  // Remove +, spaces, hyphens
  return envNumber.replace(/[^0-9]/g, '');
}

/**
 * Creates a WhatsApp message link
 * @param {string} text Message text to be URL encoded
 * @returns {string} Complete wa.me link
 */
function createWhatsAppLink(text) {
  const number = getWhatsAppNumber();
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates a WhatsApp link for general contact/reservations
 * @returns {string} Link
 */
export function getWhatsAppGeneralLink() {
  const text = '¡Hola San Diego! Me gustaría recibir más información sobre el restaurante y finca, y realizar una reserva.';
  return createWhatsAppLink(text);
}

/**
 * Generates a WhatsApp link to order a specific dish
 * @param {string} dishName Name of the dish
 * @param {number|string} price Price of the dish
 * @returns {string} Link
 */
export function getWhatsAppDishLink(dishName, price) {
  const formattedPrice = typeof price === 'number' 
    ? `$${price.toLocaleString('es-CO')}`
    : price;
  const text = `¡Hola San Diego! Me interesa ordenar el plato del menú: *${dishName}* (precio: ${formattedPrice}). ¿Me podrían confirmar disponibilidad y el proceso de pedido?`;
  return createWhatsAppLink(text);
}

/**
 * Generates a WhatsApp link to reserve/inquire about an installation
 * @param {string} installationName Name of the installation (e.g. Piscina, Cancha de fútbol)
 * @returns {string} Link
 */
export function getWhatsAppInstallationLink(installationName) {
  const text = `¡Hola San Diego! Me gustaría consultar disponibilidad y tarifas para reservar la instalación: *${installationName}*. ¡Muchas gracias!`;
  return createWhatsAppLink(text);
}
