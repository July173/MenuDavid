import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatPrice } from '../js/menuHelper';
import { resolveAssetUrl } from '../js/assetUrl';

export default function MenuLightbox({
  isOpen,
  name,
  images,
  activeIndex,
  variants,
  onSelectIndex,
  onClose,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight' && images.length > 1) {
        onSelectIndex((activeIndex + 1) % images.length);
      }
      if (event.key === 'ArrowLeft' && images.length > 1) {
        onSelectIndex((activeIndex - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, activeIndex, images.length, onClose, onSelectIndex]);

  if (!isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Vista ampliada de ${name}`}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-bg-dark/95 backdrop-blur-md p-4 animate-fade-in"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-bg-card/90 hover:bg-primary hover:text-bg-dark text-slate-100 flex items-center justify-center transition-colors shadow-lg border border-primary/30 cursor-pointer"
        aria-label="Cerrar vista ampliada"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="relative max-w-4xl w-full sm:w-auto max-h-[85vh] rounded-2xl overflow-hidden border border-primary/25 shadow-2xl bg-bg-card flex flex-col items-center animate-scale-up"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative flex items-center justify-center bg-bg-dark w-full">
          <img
            src={resolveAssetUrl(images[activeIndex])}
            alt={name}
            className="max-w-full max-h-[68vh] object-contain"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + images.length) % images.length)}
                className="absolute left-3 w-10 h-10 rounded-full bg-bg-dark/80 border border-primary/30 text-slate-100 hover:bg-primary hover:text-bg-dark flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Foto anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % images.length)}
                className="absolute right-3 w-10 h-10 rounded-full bg-bg-dark/80 border border-primary/30 text-slate-100 hover:bg-primary hover:text-bg-dark flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Siguiente foto"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="w-full bg-bg-card p-5 text-center border-t border-primary/15 space-y-2">
          <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-100">{name}</h3>
          <div className="flex flex-wrap justify-center gap-3 text-xs font-sans">
            {variants.map((variant) => (
              <span
                key={variant.id}
                className="px-3 py-1 rounded-full bg-bg-accent text-primary font-semibold border border-primary/20"
              >
                {variants.length > 1 ? `${variant.label}: ` : ''}
                {formatPrice(variant.price)}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
