/**
 * Helper functions for menu data manipulation and formatting
 */

/**
 * Formats a number price into Colombian Pesos layout (e.g., 19000 -> $19.000)
 * @param {number} price Price value
 * @returns {string} Formatted price
 */
export function formatPrice(price) {
  if (price === undefined || price === null) return '';
  return `$${Number(price).toLocaleString('es-CO')}`;
}

/**
 * Filters the dishes array by category identifier
 * @param {Array} dishes Array of all dishes
 * @param {string} categoryId Category ID to filter by
 * @returns {Array} Filtered list of dishes
 */
export function filterDishesByCategory(dishes, categoryId) {
  if (!dishes) return [];
  if (!categoryId || categoryId === 'all') return dishes;
  return dishes.filter(dish => dish.category === categoryId);
}

/**
 * Searches dishes by query matching name or description (case insensitive)
 * @param {Array} dishes Array of dishes
 * @param {string} query Search term
 * @returns {Array} Matching dishes
 */
export function searchDishes(dishes, query) {
  if (!dishes) return [];
  if (!query) return dishes;
  
  const cleanQuery = query.trim().toLowerCase();
  return dishes.filter(dish => 
    dish.name.toLowerCase().includes(cleanQuery) || 
    dish.description.toLowerCase().includes(cleanQuery)
  );
}
