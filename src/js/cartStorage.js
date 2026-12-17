/**
 * Pure cart item operations and safe localStorage persistence.
 */

const STORAGE_KEY = 'sandiego_cart_v1';

export function buildCartItemKey(dishId, variantId = 'estandar') {
  return `${dishId}::${variantId}`;
}

export function addCartItem(items, payload) {
  const variantId = payload.variantId || 'estandar';
  const variantLabel = payload.variantLabel || 'Estándar';
  const quantity = Math.max(1, Math.min(20, Number(payload.quantity) || 1));
  const key = buildCartItemKey(payload.dishId, variantId);

  const existingIndex = items.findIndex((item) => item.key === key);
  if (existingIndex >= 0) {
    return items.map((item, idx) =>
      idx === existingIndex
        ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
        : item
    );
  }

  return [
    ...items,
    {
      key,
      dishId: payload.dishId,
      name: payload.name,
      variantId,
      variantLabel,
      unitPrice: Number(payload.unitPrice) || 0,
      image: payload.image || '',
      quantity,
    },
  ];
}

export function updateCartItemQuantity(items, key, quantity) {
  const nextQty = Number(quantity) || 0;
  if (nextQty <= 0) {
    return removeCartItem(items, key);
  }
  return items.map((item) =>
    item.key === key ? { ...item, quantity: Math.min(20, nextQty) } : item
  );
}

export function removeCartItem(items, key) {
  return items.filter((item) => item.key !== key);
}

export function getCartTotals(items) {
  return items.reduce(
    (acc, item) => ({
      totalItems: acc.totalItems + (Number(item.quantity) || 0),
      totalAmount: acc.totalAmount + (Number(item.quantity) || 0) * (Number(item.unitPrice) || 0),
    }),
    { totalItems: 0, totalAmount: 0 }
  );
}

export function loadCartFromStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCartToStorage(items) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore quota/storage errors in private browsing modes
  }
}
