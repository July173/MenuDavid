import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, UtensilsCrossed, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatPrice } from '../../js/menuHelper';

export default function HeroControls({
  slide,
  slides,
  activeIndex,
  quantity,
  justAdded,
  onChangeQuantity,
  onAddToOrder,
  onPrev,
  onNext,
  onGoTo,
}) {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-40">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end pb-4 sm:pb-6">
        {/* Bottom-left: Price, stepper, and primary CTAs */}
        <div className="lg:col-span-6 flex flex-col gap-3 order-2 lg:order-1">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-white">
              {formatPrice(slide.price)}
            </span>

            <div className="inline-flex items-center gap-3 px-2.5 py-1.5 rounded-xl bg-bg-dark/65 border border-white/25 backdrop-blur-md">
              <button
                type="button"
                onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white hover:bg-primary hover:text-bg-dark transition-colors cursor-pointer"
                aria-label="Disminuir cantidad"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-5 text-center text-base font-semibold text-white" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => onChangeQuantity(Math.min(9, quantity + 1))}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white hover:bg-primary hover:text-bg-dark transition-colors cursor-pointer"
                aria-label="Aumentar cantidad"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={onAddToOrder}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-bg-dark font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-primary transition-colors shadow-lg cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              {justAdded ? 'Agregado a comanda' : 'Pedir ahora'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-bg-dark font-bold text-xs tracking-wider uppercase hover:bg-primary-light transition-colors shadow-lg shadow-primary/20"
            >
              <UtensilsCrossed className="w-4 h-4" />
              Ver Menú Completo
            </Link>
            <Link
              to="/sitio-fisico"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-bg-dark/65 border border-white/25 text-white font-semibold text-xs tracking-wider uppercase hover:border-primary hover:text-primary transition-colors backdrop-blur-md"
            >
              <MapPin className="w-4 h-4 text-primary" />
              Sitio Físico &amp; Mapa
            </Link>
          </div>
        </div>

        {/* Bottom-right: Dish info, tags, and slide navigation */}
        <div className="lg:col-span-6 flex flex-col items-start lg:items-end text-left lg:text-right gap-3 order-1 lg:order-2">
          <span className="text-xs font-bold tracking-[0.22em] text-primary uppercase font-sans">
            {slide.eyebrow}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-white leading-tight">
            {slide.titleTop} <span className="text-primary">{slide.titleAccent}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-200 max-w-md">{slide.ingredients}</p>

          <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2 pt-1">
            {slide.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full border border-white/35 bg-bg-dark/40 text-xs font-medium text-white backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}

            <div className="flex items-center gap-1.5 ml-0 sm:ml-3">
              <button
                type="button"
                onClick={onPrev}
                className="w-9 h-9 rounded-full border border-white/30 bg-bg-dark/50 text-white hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Especialidad anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 px-2">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onGoTo(idx)}
                    aria-label={`Ver ${s.titleTop} ${s.titleAccent}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex ? 'w-6 bg-primary' : 'w-2 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={onNext}
                className="w-9 h-9 rounded-full border border-white/30 bg-bg-dark/50 text-white hover:border-primary hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Siguiente especialidad"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
