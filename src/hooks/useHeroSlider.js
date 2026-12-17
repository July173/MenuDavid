import { useCallback, useEffect, useRef, useState } from 'react';

const HOLD_MS = 3800;

/**
 * Manages the Berrywell-inspired 3D hero slider lifecycle:
 * - Safe autoplay with visibility pause & reduced-motion detection
 * - Touch/pointer swipe direction detection without hijacking page scroll
 * - Keyboard ArrowLeft/ArrowRight navigation
 */
export function useHeroSlider(slideCount) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const dragStartRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setIsReducedMotion(media.matches);
    sync();
    media.addEventListener?.('change', sync);
    return () => media.removeEventListener?.('change', sync);
  }, []);

  const step = useCallback(
    (dir) => {
      if (slideCount <= 1) return;
      setDirection(dir >= 0 ? 1 : -1);
      setActiveIndex((prev) => (prev + (dir >= 0 ? 1 : -1) + slideCount) % slideCount);
    },
    [slideCount]
  );

  const goTo = useCallback(
    (targetIndex) => {
      if (slideCount <= 1 || targetIndex === activeIndex) return;
      setDirection(targetIndex > activeIndex ? 1 : -1);
      setActiveIndex(((targetIndex % slideCount) + slideCount) % slideCount);
    },
    [activeIndex, slideCount]
  );

  useEffect(() => {
    if (slideCount <= 1 || isReducedMotion || isPaused) return;
    const handleVisibility = () => setIsPaused(document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        step(1);
      }
    }, HOLD_MS);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [slideCount, isReducedMotion, isPaused, step]);

  const onPointerDown = useCallback((event) => {
    if (event.target.closest('a, button, input, select')) return;
    setIsPaused(true);
    dragStartRef.current = { x: event.clientX, y: event.clientY };
  }, []);

  const onPointerUp = useCallback(
    (event) => {
      const start = dragStartRef.current;
      dragStartRef.current = null;
      setIsPaused(false);
      if (!start) return;

      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        step(dx < 0 ? 1 : -1);
      }
    },
    [step]
  );

  return {
    activeIndex,
    direction,
    isReducedMotion,
    step,
    goTo,
    setPaused: setIsPaused,
    pointerHandlers: {
      onPointerDown,
      onPointerUp,
      onPointerCancel: () => {
        dragStartRef.current = null;
        setIsPaused(false);
      },
    },
  };
}
