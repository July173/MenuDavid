import { useState } from 'react';
import { HERO_SLIDES } from '../../data/heroSlides';
import { SITE_CONFIG } from '../../data/siteConfig';
import { useHeroSlider } from '../../hooks/useHeroSlider';
import { usePointerParallax } from '../../hooks/usePointerParallax';
import { useCart } from '../../hooks/useCart';
import HeroDishLayers from './HeroDishLayers';
import HeroControls from './HeroControls';

export default function HeroSplit3D() {
  const { activeIndex, direction, isReducedMotion, step, goTo, pointerHandlers } =
    useHeroSlider(HERO_SLIDES.length);
  const parallaxRef = usePointerParallax(isReducedMotion);
  const { addItem, openCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const slide = HERO_SLIDES[activeIndex];

  const handleAddToOrder = () => {
    addItem({
      dishId: slide.dishId,
      name: `${slide.titleTop} ${slide.titleAccent}`,
      variantId: 'estandar',
      variantLabel: 'Estándar',
      unitPrice: slide.price,
      image: slide.mainImage,
      quantity,
    });
    setJustAdded(true);
    openCart();
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <section
      ref={parallaxRef}
      {...pointerHandlers}
      aria-label="Especialidades destacadas de San Diego"
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') step(1);
        if (event.key === 'ArrowLeft') step(-1);
      }}
      style={{
        '--hero-stage': slide.stageColor,
        '--hero-glow': slide.glowColor,
        '--hero-accent': slide.accentColor,
      }}
      className="hero-stage-shell relative min-h-[100svh] w-full flex flex-col justify-between pt-[72px] sm:pt-20 overflow-hidden"
    >
      {/* Atmospheric radial glow & subtle vignette */}
      <div aria-hidden="true" className="hero-stage-glow absolute inset-0 pointer-events-none" />

      {/* Top-left editorial intro */}
      <div className="relative z-40 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-1">
        <p
          className="max-w-xs text-xs sm:text-sm font-medium leading-snug"
          style={{ color: 'var(--hero-accent)' }}
        >
          {SITE_CONFIG.tagline}
        </p>
      </div>

      {/* Center 3D Z-depth split-word stage */}
      <div className="relative z-20 flex-1 flex items-center justify-center px-2 py-1 sm:py-2">
        <HeroDishLayers
          slide={slide}
          direction={direction}
          isReducedMotion={isReducedMotion}
        />
      </div>

      {/* Bottom controls & CTAs */}
      <HeroControls
        slide={slide}
        slides={HERO_SLIDES}
        activeIndex={activeIndex}
        quantity={quantity}
        justAdded={justAdded}
        onChangeQuantity={setQuantity}
        onAddToOrder={handleAddToOrder}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
        onGoTo={goTo}
      />
    </section>
  );
}
