/**
 * Helper functions for menu data manipulation, normalization, and formatting.
 */

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Formats a numeric price into Colombian Pesos layout (e.g., 19000 -> $19.000).
 * @param {number|string|null|undefined} price
 * @returns {string}
 */
export function formatPrice(price) {
  if (price === undefined || price === null || price === '') return '';
  const numeric = Number(price);
  if (!Number.isFinite(numeric)) return '';
  return `$${numeric.toLocaleString('es-CO')}`;
}

/**
 * Filters dishes by category identifier.
 * @param {Array} dishes
 * @param {string} categoryId
 * @returns {Array}
 */
export function filterDishesByCategory(dishes, categoryId) {
  if (!Array.isArray(dishes)) return [];
  if (!categoryId || categoryId === 'all') return dishes;
  return dishes.filter((dish) => dish.category === categoryId);
}

/**
 * Searches dishes matching name, description, or category (case and accent insensitive).
 * @param {Array} dishes
 * @param {string} query
 * @returns {Array}
 */
export function searchDishes(dishes, query) {
  if (!Array.isArray(dishes)) return [];
  const cleanQuery = normalizeText(query);
  if (!cleanQuery) return dishes;

  return dishes.filter((dish) => {
    const haystack = normalizeText(`${dish.name} ${dish.description} ${dish.badge ?? ''}`);
    return haystack.includes(cleanQuery);
  });
}

/**
 * Returns normalized selectable variants/presentations for a dish.
 * Supports explicit `variants` arrays as well as legacy `priceLarge`/`priceHalf`/`priceCorona` fields.
 * @param {Object} dish
 * @returns {Array<{id: string, label: string, price: number}>}
 */
export function getDishVariants(dish) {
  if (!dish) return [];
  if (Array.isArray(dish.variants) && dish.variants.length > 0) {
    return dish.variants;
  }

  const variants = [{ id: dish.priceLarge ? 'personal' : 'estandar', label: dish.priceLarge ? 'Personal' : 'Estándar', price: dish.price }];

  if (dish.priceLarge) {
    variants.push({ id: 'familiar', label: 'Familiar', price: dish.priceLarge });
  }
  if (dish.priceHalf) {
    variants[0] = { id: 'jarra', label: 'Jarra', price: dish.price };
    variants.push({ id: 'media', label: 'Media', price: dish.priceHalf });
  }
  if (dish.priceCorona) {
    variants[0] = { id: 'clasica', label: 'Clásica', price: dish.price };
    variants.push({ id: 'corona', label: 'Con Corona', price: dish.priceCorona });
  }

  return variants;
}
