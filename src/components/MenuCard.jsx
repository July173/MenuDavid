import { useState, useEffect, useMemo } from 'react';
import { MessageCircle, Maximize2, Plus, Check } from 'lucide-react';
import { formatPrice, getDishVariants } from '../js/menuHelper';
import { resolveAssetUrl } from '../js/assetUrl';
import { getWhatsAppDishLink } from '../js/whatsapp';
import { useCart } from '../hooks/useCart';
import MenuLightbox from './MenuLightbox';
import VariantSelector from './VariantSelector';

export default function MenuCard({ dish }) {
  const { id, name, description, badge, image, images, options } = dish;
  const { addItem } = useCart();

  const variants = useMemo(() => getDishVariants(dish), [dish]);
  const [selectedVariantId, setSelectedVariantId] = useState(variants[0]?.id ?? 'estandar');
  const [selectedOption, setSelectedOption] = useState(
    Array.isArray(options) && options.length > 0 ? options[0] : ''
  );
  const [justAdded, setJustAdded] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const imageList = useMemo(
    () => (Array.isArray(images) && images.length > 0 ? images : [image]),
    [images, image]
  );

  useEffect(() => {
    if (imageList.length <= 1) return;
    const interval = window.setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % imageList.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, [imageList]);

  const activeVariant =
    variants.find((variant) => variant.id === selectedVariantId) ?? variants[0] ?? {
      id: 'estandar',
      label: 'Estándar',
      price: dish.price,
    };

  const fullVariantLabel = useMemo(() => {
    const parts = [];
    if (variants.length > 1 || activeVariant.label !== 'Estándar') {
      parts.push(activeVariant.label);
    }
    if (selectedOption) {
      parts.push(selectedOption);
    }
    return parts.join(' · ') || 'Estándar';
  }, [variants.length, activeVariant.label, selectedOption]);

  const handleAddToCart = () => {
    addItem({
      dishId: id,
      name,
      variantId: `${activeVariant.id}-${selectedOption || 'base'}`,
      variantLabel: fullVariantLabel,
      unitPrice: activeVariant.price,
      image: imageList[0],
      quantity: 1,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const orderLink = getWhatsAppDishLink(name, activeVariant.price, fullVariantLabel);

  return (
    <article className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col sm:flex-row h-full">
      <div className="relative w-full sm:w-2/5 aspect-[4/3] sm:aspect-auto overflow-hidden shrink-0 bg-bg-dark">
        {imageList.map((imgUrl, index) => (
          <img
            key={imgUrl}
            src={resolveAssetUrl(imgUrl)}
            alt={`${name} (${index + 1})`}
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
              index === currentImageIndex
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-105 pointer-events-none'
            }`}
            loading="lazy"
          />
        ))}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-bg-dark/65 via-transparent to-transparent pointer-events-none"
        />

        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-bg-dark/85 border border-primary/50 text-primary hover:bg-primary hover:text-bg-dark flex items-center justify-center transition-colors shadow-lg cursor-pointer"
          aria-label={`Ampliar foto de ${name}`}
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {imageList.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10 bg-bg-dark/70 px-2.5 py-1 rounded-full">
            {imageList.map((url, index) => (
              <span
                key={url}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? 'bg-primary w-3.5' : 'bg-slate-400/70 w-1.5'
                }`}
              />
            ))}
          </div>
        )}

        {badge && (
          <span className="absolute top-3 left-3 bg-primary text-bg-dark font-sans text-[11px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-md z-10">
            {badge}
          </span>
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow gap-4">
        <div className="space-y-3">
          <div className="flex justify-between items-start gap-3">
            <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-100 group-hover:text-primary transition-colors leading-snug">
              {name}
            </h3>
            <span className="text-lg font-bold text-primary font-sans shrink-0">
              {formatPrice(activeVariant.price)}
            </span>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">{description}</p>

          <VariantSelector
            variants={variants}
            activeVariantId={activeVariant.id}
            onSelectVariant={setSelectedVariantId}
            options={options}
            selectedOption={selectedOption}
            onSelectOption={setSelectedOption}
          />
        </div>

        <div className="flex items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleAddToCart}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-bg-dark hover:bg-primary-light transition-colors text-xs font-bold tracking-wider uppercase cursor-pointer"
          >
            {justAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {justAdded ? 'Agregado' : 'Agregar'}
          </button>

          <a
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-primary/45 text-slate-200 hover:bg-primary/15 hover:border-primary transition-colors text-xs font-semibold"
            aria-label={`Pedir ${name} directamente por WhatsApp`}
            title="Pedir solo este plato por WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-primary" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>

      <MenuLightbox
        isOpen={isLightboxOpen}
        name={name}
        images={imageList}
        activeIndex={currentImageIndex}
        variants={variants}
        onSelectIndex={setCurrentImageIndex}
        onClose={() => setIsLightboxOpen(false)}
      />
    </article>
  );
}
