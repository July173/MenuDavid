import { Plus, Minus, Trash2 } from 'lucide-react';
import { formatPrice } from '../js/menuHelper';
import { resolveAssetUrl } from '../js/assetUrl';

export default function CartItemRow({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-bg-dark/70 border border-slate-800">
      {item.image && (
        <img
          src={resolveAssetUrl(item.image)}
          alt={item.name}
          className="w-16 h-16 rounded-lg object-cover shrink-0 border border-primary/20"
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-100 truncate">{item.name}</p>
        <p className="text-xs text-slate-400">{item.variantLabel}</p>
        <p className="text-xs font-bold text-primary mt-0.5">
          {formatPrice(item.unitPrice * item.quantity)}
        </p>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
          className="w-8 h-8 rounded-lg bg-bg-accent text-slate-200 hover:bg-primary hover:text-bg-dark flex items-center justify-center transition-colors cursor-pointer"
          aria-label={`Quitar uno de ${item.name}`}
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="w-6 text-center text-sm font-semibold text-slate-100">
          {item.quantity}
        </span>
        <button
          type="button"
          onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
          className="w-8 h-8 rounded-lg bg-bg-accent text-slate-200 hover:bg-primary hover:text-bg-dark flex items-center justify-center transition-colors cursor-pointer"
          aria-label={`Sumar uno de ${item.name}`}
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          onClick={() => onRemove(item.key)}
          className="w-8 h-8 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 flex items-center justify-center transition-colors cursor-pointer ml-1"
          aria-label={`Eliminar ${item.name}`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
