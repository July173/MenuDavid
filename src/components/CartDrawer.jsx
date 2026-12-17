import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, MessageCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../js/menuHelper';
import { getWhatsAppCartLink } from '../js/whatsapp';
import CartItemRow from './CartItemRow';

const ORDER_TYPES = ['Mesa en el restaurante', 'Recoger en finca', 'Evento / Reserva grupal'];

export default function CartDrawer() {
  const { items, isOpen, totalItems, totalAmount, closeCart, updateQuantity, removeItem, clearCart } =
    useCart();
  const [customerName, setCustomerName] = useState('');
  const [orderType, setOrderType] = useState(ORDER_TYPES[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const whatsappUrl =
    items.length > 0 ? getWhatsAppCartLink(items, { customerName, orderType, notes }) : '#';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-[9998] flex justify-end bg-bg-dark/80 backdrop-blur-sm animate-fade-in"
      onClick={closeCart}
    >
      <aside
        className="w-full max-w-md h-full bg-bg-card border-l border-primary/25 shadow-2xl flex flex-col justify-between"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 id="cart-drawer-title" className="text-lg font-bold font-serif text-slate-100">
                Tu Comanda ({totalItems})
              </h2>
              <p className="text-xs text-slate-400">Arma tu pedido y envíalo en un solo chat</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="w-10 h-10 rounded-full bg-bg-accent text-slate-200 hover:bg-primary hover:text-bg-dark flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Cerrar comanda"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl border border-dashed border-slate-700/70 bg-bg-dark/50 space-y-2">
              <p className="text-sm font-medium text-slate-200">Tu comanda está vacía</p>
              <p className="text-xs text-slate-400">
                Agrega platos, bebidas o adicionales desde la carta para enviar todo junto por WhatsApp.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <CartItemRow
                key={item.key}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
              />
            ))
          )}

          {items.length > 0 && (
            <div className="pt-3 border-t border-slate-800 space-y-3">
              <div>
                <label htmlFor="cart-order-type" className="block text-xs font-semibold text-slate-300 mb-1">
                  Modalidad
                </label>
                <select
                  id="cart-order-type"
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-bg-dark border border-slate-700 text-sm text-slate-100 focus:border-primary focus:outline-none"
                >
                  {ORDER_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cart-customer-name" className="block text-xs font-semibold text-slate-300 mb-1">
                  Tu nombre (opcional)
                </label>
                <input
                  id="cart-customer-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ej. Laura / Mesa 4"
                  className="w-full px-3 py-2.5 rounded-xl bg-bg-dark border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="cart-notes" className="block text-xs font-semibold text-slate-300 mb-1">
                  Notas de cocina o reserva (opcional)
                </label>
                <textarea
                  id="cart-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ej. Término 3/4, sin cebolla, llegamos a la 1:00 PM"
                  className="w-full px-3 py-2 rounded-xl bg-bg-dark border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:border-primary focus:outline-none resize-none"
                />
              </div>
            </div>
          )}
        </div>

        <div className="p-5 border-t border-slate-800 bg-bg-dark/90 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300">Total estimado</span>
            <span className="text-xl font-bold font-sans text-primary">{formatPrice(totalAmount)}</span>
          </div>
          <div className="flex gap-2">
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="px-4 py-3 rounded-xl border border-slate-700 text-slate-300 hover:text-slate-100 hover:border-slate-500 text-xs font-semibold transition-colors cursor-pointer"
              >
                Vaciar
              </button>
            )}
            <a
              href={whatsappUrl}
              target={items.length > 0 ? '_blank' : undefined}
              rel={items.length > 0 ? 'noopener noreferrer' : undefined}
              onClick={(event) => {
                if (items.length === 0) event.preventDefault();
              }}
              aria-disabled={items.length === 0}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-colors ${
                items.length > 0
                  ? 'bg-primary text-bg-dark hover:bg-primary-light shadow-lg shadow-primary/20'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              Enviar pedido por WhatsApp
            </a>
          </div>
        </div>
      </aside>
    </div>,
    document.body
  );
}
