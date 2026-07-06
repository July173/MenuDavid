import { MessageCircle } from 'lucide-react';
import { formatPrice } from '../js/menuHelper';
import { getWhatsAppDishLink } from '../js/whatsapp';

export default function MenuCard({ dish }) {
  const { name, description, price, priceLarge, priceHalf, priceCorona, badge, image } = dish;

  // Generate WhatsApp order link
  const orderLink = getWhatsAppDishLink(name, price);

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col sm:flex-row h-full transition-all duration-300">
      {/* Dish Image */}
      <div className="relative w-full sm:w-1/3 aspect-video sm:aspect-square overflow-hidden shrink-0">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          loading="lazy"
        />
        {/* Special Badge over image */}
        {badge && (
          <span className="absolute top-3 left-3 bg-primary text-bg-dark font-sans text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-md z-10">
            {badge}
          </span>
        )}
      </div>

      {/* Dish Details */}
      <div className="p-6 flex flex-col justify-between flex-grow">
        <div>
          {/* Header (Title & Price) */}
          <div className="flex justify-between items-start gap-4 mb-2">
            <h3 className="text-xl font-bold font-serif text-slate-100 group-hover:text-primary transition-colors duration-300">
              {name}
            </h3>
            
            {/* Price section */}
            <div className="flex flex-col items-end shrink-0">
              <span className="text-lg font-bold text-primary font-sans">
                {formatPrice(price)}
              </span>
              {/* Support multi-price dishes (e.g. Picada Criolla 35/65k) */}
              {priceLarge && (
                <span className="text-xs text-slate-400">
                  Familiar: {formatPrice(priceLarge)}
                </span>
              )}
              {priceHalf && (
                <span className="text-xs text-slate-400">
                  Media: {formatPrice(priceHalf)}
                </span>
              )}
              {priceCorona && (
                <span className="text-xs text-slate-400">
                  Con Corona: {formatPrice(priceCorona)}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-400 font-light leading-relaxed mb-6">
            {description}
          </p>
        </div>

        {/* WhatsApp Call To Action Button */}
        <div className="pt-2">
          <a
            href={orderLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-primary/40 text-slate-200 hover:bg-primary hover:text-bg-dark hover:border-primary transition-all duration-300 text-xs font-bold tracking-wider"
          >
            <MessageCircle className="w-4 h-4 text-primary group-hover:text-bg-dark" />
            PEDIR POR WHATSAPP
          </a>
        </div>
      </div>
    </div>
  );
}
