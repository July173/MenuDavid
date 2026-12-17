import { useEffect, useMemo, useState } from 'react';
import {
  addCartItem,
  getCartTotals,
  loadCartFromStorage,
  removeCartItem,
  saveCartToStorage,
  updateCartItemQuantity,
} from '../js/cartStorage';
import { CartContext } from './cartContext';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => loadCartFromStorage());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    saveCartToStorage(items);
  }, [items]);

  const totals = useMemo(() => getCartTotals(items), [items]);

  const value = useMemo(
    () => ({
      items,
      isOpen,
      totalItems: totals.totalItems,
      totalAmount: totals.totalAmount,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem: (payload) => setItems((prev) => addCartItem(prev, payload)),
      updateQuantity: (key, qty) => setItems((prev) => updateCartItemQuantity(prev, key, qty)),
      removeItem: (key) => setItems((prev) => removeCartItem(prev, key)),
      clearCart: () => setItems([]),
    }),
    [items, isOpen, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
