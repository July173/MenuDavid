import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MessageCircle, Maximize2, X } from 'lucide-react';
import { formatPrice } from '../js/menuHelper';
import { getWhatsAppDishLink } from '../js/whatsapp';

export default function MenuCard({ dish }) {
  const { name, description, price, priceLarge, priceHalf, priceCorona, badge, image, images } = dish;

  // Generate WhatsApp order link
  const orderLink = getWhatsAppDishLink(name, price);

  // Lightbox state
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Slideshow logic for multiple images
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const imageList = images && images.length > 0 ? images : [image];

  useEffect(() => {
    if (imageList.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % imageList.length);
    }, 3000); // Crossfade image every 3 seconds

    return () => clearInterval(interval);
  }, [imageList]);

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col sm:flex-row h-full transition-all duration-300">
      {/* Dish Image / Slideshow */}
      <div className="relative w-full sm:w-1/3 aspect-video sm:aspect-square overflow-hidden shrink-0 bg-bg-dark">
        {imageList.map((imgUrl, index) => (
          <img 
            key={imgUrl}
            src={imgUrl} 
            alt={`${name} - ${index}`} 
            className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ${
              index === currentImageIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
            }`}
            loading="lazy"
          />
        ))}
        {/* Zoom Button */}
        <button
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-bg-dark border border-primary/40 text-primary hover:bg-primary hover:text-bg-dark flex items-center justify-center transition-all duration-300 shadow-lg cursor-pointer"
          aria-label="Ver imagen grande"
        >
          <Maximize2 className="w-5 h-5" />
        </button>
        {/* Carousel indicators (dots) */}
        {imageList.length > 1 && (
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex space-x-1.5 z-10 bg-bg-dark/40 px-2 py-1 rounded-full backdrop-blur-[2px]">
            {imageList.map((_, index) => (
              <span 
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImageIndex ? 'bg-primary w-3' : 'bg-slate-400/60'
                }`}
              />
            ))}
          </div>
        )}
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
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-slate-100 group-hover:text-primary transition-colors duration-300">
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
          <p className="text-base text-slate-100 font-semibold leading-relaxed mb-6">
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
      {/* Lightbox Modal */}
      {isLightboxOpen && createPortal(
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-bg-dark/95 backdrop-blur-md p-4 transition-all duration-300 animate-fade-in cursor-zoom-out"
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Close Button */}
          <button 
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-slate-800/80 hover:bg-primary hover:text-bg-dark text-slate-100 flex items-center justify-center transition-all duration-300 shadow-lg border border-slate-700/50 cursor-pointer"
            aria-label="Cerrar vista grande"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Large Image container */}
          <div 
            className="relative max-w-4xl max-h-[80vh] rounded-2xl overflow-hidden border border-primary/20 shadow-2xl bg-bg-card flex flex-col items-center animate-scale-up cursor-default"
            onClick={(e) => e.stopPropagation()} // Prevent close when clicking image
          >
            <img 
              src={imageList[currentImageIndex]} 
              alt={name} 
              className="max-w-full max-h-[70vh] object-contain"
            />
            {/* Dish info at bottom */}
            <div className="w-full bg-bg-card/90 p-5 text-center border-t border-primary/10">
              <h3 className="text-xl sm:text-2xl font-bold font-serif text-slate-100">
                {name}
              </h3>
              <p className="text-xs text-primary font-sans mt-1">
                {formatPrice(price)}
              </p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
