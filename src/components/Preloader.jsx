import { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';
import { resolveAssetUrl } from '../js/assetUrl';

/**
 * Branded entrance preloader displaying the official San Diego emblem and logo.
 * Resolves quickly once fonts/hero ready or hits a safe max timeout; skips under reduced motion.
 */
export default function Preloader() {
  const [phase, setPhase] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    let cancelled = false;
    const minDelay = new Promise((resolve) => window.setTimeout(resolve, 750));
    const fontsReady = document.fonts?.ready?.catch(() => {}) ?? Promise.resolve();
    const failSafe = window.setTimeout(() => {
      if (!cancelled) setPhase('fading');
    }, 1800);

    Promise.all([minDelay, fontsReady]).then(() => {
      if (!cancelled) setPhase('fading');
    });

    return () => {
      cancelled = true;
      window.clearTimeout(failSafe);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'fading') return;
    const timer = window.setTimeout(() => setPhase('done'), 420);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Cargando San Diego Restaurante y Finca"
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0A0E17] px-6 transition-opacity duration-500 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center gap-5 animate-scale-up text-center">
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden border-2 border-primary/50 shadow-[0_0_50px_rgba(212,175,55,0.28)] bg-[#D91E2A]">
          <img
            src={resolveAssetUrl(SITE_CONFIG.emblemPath)}
            alt="Emblema San Diego Restaurante y Finca"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-1.5">
          <p className="text-2xl sm:text-3xl font-bold tracking-[0.22em] text-primary font-serif">
            {SITE_CONFIG.brandName}
          </p>
          <p className="text-[11px] tracking-[0.28em] text-slate-300 uppercase font-sans">
            {SITE_CONFIG.subtitle}
          </p>
        </div>

        <div className="w-44 h-1 rounded-full bg-bg-accent overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-primary-dark via-primary-light to-primary animate-pulse" />
        </div>
      </div>
    </div>
  );
}
