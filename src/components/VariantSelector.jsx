import { formatPrice } from '../js/menuHelper';

export default function VariantSelector({
  variants,
  activeVariantId,
  onSelectVariant,
  options,
  selectedOption,
  onSelectOption,
}) {
  return (
    <>
      {variants.length > 1 && (
        <div className="flex flex-wrap gap-1.5 pt-1" role="group" aria-label="Presentación">
          {variants.map((variant) => {
            const selected = variant.id === activeVariantId;
            return (
              <button
                key={variant.id}
                type="button"
                onClick={() => onSelectVariant(variant.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-primary text-bg-dark border-primary'
                    : 'bg-bg-dark/60 text-slate-300 border-slate-700 hover:border-primary/50'
                }`}
              >
                {variant.label} · {formatPrice(variant.price)}
              </button>
            );
          })}
        </div>
      )}

      {Array.isArray(options) && options.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1" role="group" aria-label="Opciones">
          {options.map((opt) => {
            const selected = opt === selectedOption;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => onSelectOption(opt)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                  selected
                    ? 'bg-primary/20 text-primary-light border-primary'
                    : 'bg-bg-dark/50 text-slate-300 border-slate-700 hover:border-slate-500'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}
