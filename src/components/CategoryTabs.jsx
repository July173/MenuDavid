import { useEffect, useRef, useState } from 'react';

/**
 * Sticky category strip with a sliding sesame-gold underline inspired by Seoul Street tabs.
 * Uses CSS sticky (never flips to fixed unexpectedly) and hides raw scrollbars cleanly.
 */
export default function CategoryTabs({ categories, activeCategory, onSelectCategory }) {
  const listRef = useRef(null);
  const buttonRefs = useRef({});
  const [underline, setUnderline] = useState({ width: 0, left: 0, ready: false });

  useEffect(() => {
    const updateUnderline = () => {
      const container = listRef.current;
      const activeBtn = buttonRefs.current[activeCategory];
      if (!container || !activeBtn) return;

      setUnderline({
        width: activeBtn.offsetWidth,
        left: activeBtn.offsetLeft,
        ready: true,
      });

      // Keep active tab comfortably visible on narrow viewports
      const targetScroll =
        activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.offsetWidth / 2;
      container.scrollTo({ left: Math.max(0, targetScroll), behavior: 'smooth' });
    };

    updateUnderline();
    window.addEventListener('resize', updateUnderline);
    return () => window.removeEventListener('resize', updateUnderline);
  }, [activeCategory, categories]);

  return (
    <div className="sticky top-[76px] z-30 bg-bg-dark/95 backdrop-blur-md border-y border-primary/20 shadow-md mb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={listRef}
          className="relative flex items-center gap-2 sm:gap-5 overflow-x-auto no-scrollbar py-2.5"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                ref={(el) => {
                  if (el) buttonRefs.current[category.id] = el;
                }}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`relative shrink-0 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wider uppercase transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? 'text-primary bg-primary/10'
                    : 'text-slate-300 hover:text-primary hover:bg-bg-accent/50'
                }`}
              >
                {category.name}
              </button>
            );
          })}

          {underline.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1.5 h-[2px] bg-primary rounded-full transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{
                width: `${underline.width}px`,
                transform: `translateX(${underline.left}px)`,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
