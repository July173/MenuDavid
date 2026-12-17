import { useEffect, useRef } from 'react';
import { resolveAssetUrl } from '../../js/assetUrl';

function useSlideMotion(ref, activeKey, direction, isReducedMotion, config) {
  const isFirstMount = useRef(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || isReducedMotion || !el.animate) return;

    if (isFirstMount.current) {
      isFirstMount.current = false;
      el.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(${config.enterX}px, 110px, 0) rotate(${config.startTilt}deg) scale(0.92)`,
          },
          {
            opacity: 1,
            transform: `translate3d(0px, 0px, 0) rotate(${config.restTilt}deg) scale(1)`,
          },
        ],
        {
          duration: 780,
          delay: config.delay,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
          fill: 'both',
        }
      );
      return;
    }

    const fromY = direction >= 0 ? 130 : -130;
    el.animate(
      [
        {
          opacity: 0,
          transform: `translate3d(${config.enterX}px, ${fromY}px, 0) rotate(${config.startTilt}deg) scale(0.9)`,
        },
        {
          opacity: 1,
          transform: `translate3d(0px, 0px, 0) rotate(${config.restTilt}deg) scale(1)`,
        },
      ],
      {
        duration: 680,
        delay: config.delay,
        easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        fill: 'both',
      }
    );
  }, [activeKey, direction, isReducedMotion, config.delay, config.enterX, config.restTilt, config.startTilt, ref]);
}

/**
 * Renders the 5 Z-depth layers (wordBack -> side dish -> main dish -> wordFront -> floating garnish parts).
 * All decorative overlap layers carry pointer-events-none so text/buttons remain clickable.
 */
export default function HeroDishLayers({ slide, direction, isReducedMotion }) {
  const mainRef = useRef(null);
  const sideRef = useRef(null);
  const topPartRef = useRef(null);
  const bottomPartRef = useRef(null);

  useSlideMotion(mainRef, slide.id, direction, isReducedMotion, {
    delay: 60,
    enterX: -24,
    startTilt: -8,
    restTilt: -3,
  });
  useSlideMotion(sideRef, slide.id, direction, isReducedMotion, {
    delay: 120,
    enterX: 36,
    startTilt: 8,
    restTilt: 4,
  });
  useSlideMotion(topPartRef, slide.id, direction, isReducedMotion, {
    delay: 170,
    enterX: -20,
    startTilt: -14,
    restTilt: -8,
  });
  useSlideMotion(bottomPartRef, slide.id, direction, isReducedMotion, {
    delay: 210,
    enterX: 20,
    startTilt: 14,
    restTilt: 7,
  });

  return (
    <div className="relative w-full max-w-[900px] h-[310px] sm:h-[380px] lg:h-[clamp(350px,49svh,475px)] mx-auto select-none pointer-events-none flex items-center justify-center">
      {/* Z-10: Upper condensed word behind the dishes */}
      <span
        aria-hidden="true"
        className="font-display uppercase text-white/95 leading-[0.78] tracking-[-0.02em] absolute top-1 sm:top-2 left-4 sm:left-10 lg:left-12 text-[110px] sm:text-[165px] lg:text-[clamp(165px,24svh,228px)] z-10 drop-shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
        style={{
          transform: 'translate3d(calc(var(--px, 0) * -8px), calc(var(--py, 0) * -6px), 0) scaleX(0.86)',
          transformOrigin: 'left center',
        }}
      >
        {slide.wordBack}
      </span>

      {/* Z-15: Secondary companion plate/drink behind the main dish */}
      <div
        className="absolute top-2 sm:top-4 right-4 sm:right-12 lg:right-14 w-[125px] sm:w-[175px] lg:w-[215px] z-[15]"
        style={{
          transform: 'translate3d(calc(var(--px, 0) * -14px), calc(var(--py, 0) * -10px), 0)',
        }}
      >
        <img
          ref={sideRef}
          src={resolveAssetUrl(slide.sideImage)}
          alt={slide.sideAlt}
          className="w-full h-auto object-contain hero-side-shadow"
          fetchPriority="high"
        />
      </div>

      {/* Z-20: Hero focal main dish between wordBack and wordFront */}
      <div
        className="relative z-20 w-[250px] sm:w-[345px] lg:w-[clamp(320px,45svh,435px)] translate-y-1 sm:translate-y-2"
        style={{
          transform:
            'perspective(900px) translate3d(calc(var(--px, 0) * 14px), calc(var(--py, 0) * 10px), 0) rotateY(calc(var(--px, 0) * 5deg)) rotateX(calc(var(--py, 0) * -4deg))',
        }}
      >
        <img
          ref={mainRef}
          src={resolveAssetUrl(slide.mainImage)}
          alt={slide.mainAlt}
          className="w-full h-auto max-h-[245px] sm:max-h-[310px] lg:max-h-[38svh] object-contain mx-auto hero-dish-shadow"
          fetchPriority="high"
        />
      </div>

      {/* Z-30: Lower condensed word overlapping the bottom edge of the main dish */}
      <span
        aria-hidden="true"
        className="font-display uppercase text-white leading-[0.78] tracking-[-0.02em] absolute bottom-0 sm:bottom-1 right-4 sm:right-10 lg:right-10 text-[116px] sm:text-[175px] lg:text-[clamp(175px,25svh,240px)] z-30 drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
        style={{
          transform: 'translate3d(calc(var(--px, 0) * 18px), calc(var(--py, 0) * 12px), 0) scaleX(0.86)',
          transformOrigin: 'right center',
        }}
      >
        {slide.wordFront}
      </span>

      {/* Z-35: Floating garnish parts (fast foreground parallax) */}
      <div
        className="hidden sm:block absolute bottom-8 left-4 sm:left-8 lg:left-6 w-[84px] lg:w-[116px] z-[35]"
        style={{
          transform: 'translate3d(calc(var(--px, 0) * 28px), calc(var(--py, 0) * 20px), 0)',
        }}
      >
        <img
          ref={topPartRef}
          src={resolveAssetUrl(slide.floatTopImage)}
          alt=""
          aria-hidden="true"
          className="w-full h-auto object-contain hero-side-shadow opacity-95"
        />
      </div>

      <div
        className="hidden sm:block absolute top-1/2 -translate-y-8 right-2 lg:right-4 w-[80px] lg:w-[108px] z-[35]"
        style={{
          transform: 'translate3d(calc(var(--px, 0) * 24px), calc(var(--py, 0) * -18px), 0)',
        }}
      >
        <img
          ref={bottomPartRef}
          src={resolveAssetUrl(slide.floatBottomImage)}
          alt=""
          aria-hidden="true"
          className="w-full h-auto object-contain hero-side-shadow opacity-95"
        />
      </div>
    </div>
  );
}
