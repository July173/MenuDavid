import { describe, it, expect } from 'vitest';
import {
  addCartItem,
  updateCartItemQuantity,
  removeCartItem,
  getCartTotals,
} from '../js/cartStorage';

describe('cartStorage pure state transitions', () => {
  it('merges matching dish + variant quantities when adding', () => {
    let items = addCartItem([], {
      dishId: 'limonadas',
      name: 'Limonadas Especiales',
      variantId: 'coco',
      variantLabel: 'Coco',
      unitPrice: 13000,
      image: '/images/LimonadaCoco.webp',
      quantity: 1,
    });
    items = addCartItem(items, {
      dishId: 'limonadas',
      name: 'Limonadas Especiales',
      variantId: 'coco',
      variantLabel: 'Coco',
      unitPrice: 13000,
      image: '/images/LimonadaCoco.webp',
      quantity: 2,
    });

    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(3);
    expect(getCartTotals(items)).toEqual({ totalItems: 3, totalAmount: 39000 });
  });

  it('keeps distinct variants separate and removes when quantity drops to zero', () => {
    let items = addCartItem([], {
      dishId: 'picada',
      name: 'Picada Criolla',
      variantId: 'personal',
      variantLabel: 'Personal',
      unitPrice: 35000,
      quantity: 1,
    });
    items = addCartItem(items, {
      dishId: 'picada',
      name: 'Picada Criolla',
      variantId: 'familiar',
      variantLabel: 'Familiar',
      unitPrice: 65000,
      quantity: 1,
    });

    expect(items).toHaveLength(2);
    const key = items[0].key;
    items = updateCartItemQuantity(items, key, 0);
    expect(items).toHaveLength(1);
    items = removeCartItem(items, items[0].key);
    expect(items).toEqual([]);
  });
});
