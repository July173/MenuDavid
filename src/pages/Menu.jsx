import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import menuData from '../data/menu.json';
import { SITE_CONFIG } from '../data/siteConfig';
import MenuCard from '../components/MenuCard';
import CategoryTabs from '../components/CategoryTabs';
import { filterDishesByCategory, searchDishes } from '../js/menuHelper';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuData.categories[0]?.id ?? 'entradas');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (searchQuery) return;
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 210;
      for (const category of menuData.categories) {
        const element = document.getElementById(category.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveCategory(category.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [searchQuery]);

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(categoryId);
    if (!element) return;
    const offset = 148;
    const y = element.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const searchedDishes = searchQuery
    ? searchDishes(menuData.dishes, searchQuery)
    : menuData.dishes;

  return (
    <div className="bg-bg-dark min-h-screen pt-24 pb-20">
      {/* Menu Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 text-center">
        <div className="max-w-2xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="h-[1px] w-6 bg-primary" />
            <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase font-sans">
              CARTA OFICIAL
            </span>
            <span className="h-[1px] w-6 bg-primary" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-serif text-slate-100">
            Nuestro Menú
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Sabores auténticos preparados al momento con recetas de tradición. Elige tus platos y
            arma tu comanda completa para WhatsApp.
          </p>
        </div>
      </div>

      {/* Buscador */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="search"
            aria-label="Buscar plato o ingrediente en el menú"
            placeholder="Buscar plato o ingrediente... (ej. Hamburguesa, patacón, salmón)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-12 py-3.5 bg-bg-card border border-primary/25 hover:border-primary/45 focus:border-primary focus:outline-none rounded-xl text-slate-100 placeholder-slate-400 text-sm font-sans transition-colors shadow-lg"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg text-slate-400 hover:text-primary flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Tabs fijas con subrayado dorado deslizante */}
      {!searchQuery && (
        <CategoryTabs
          categories={menuData.categories}
          activeCategory={activeCategory}
          onSelectCategory={handleCategoryClick}
        />
      )}

      {/* Listado de platos */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {searchQuery ? (
          <div className="space-y-6">
            <h2 className="text-xl font-serif text-slate-200">
              Resultados de búsqueda ({searchedDishes.length})
            </h2>
            {searchedDishes.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                {searchedDishes.map((dish) => (
                  <MenuCard key={dish.id} dish={dish} />
                ))}
              </div>
            ) : (
              <div className="text-center py-14 px-4 bg-bg-card rounded-2xl border border-dashed border-slate-700 space-y-3">
                <p className="text-slate-300">No encontramos platos que coincidan con tu búsqueda.</p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 rounded-lg bg-primary text-bg-dark text-xs font-bold uppercase cursor-pointer"
                >
                  Ver toda la carta
                </button>
              </div>
            )}
          </div>
        ) : (
          menuData.categories.map((category, catIdx) => {
            const dishes = filterDishesByCategory(menuData.dishes, category.id);
            if (dishes.length === 0) return null;

            return (
              <section key={category.id} id={category.id} className="scroll-mt-40">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-slate-800 pb-4 mb-8 gap-3">
                  <div>
                    <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase font-sans">
                      {category.tagline}
                    </span>
                    <h2 className="text-3xl font-extrabold font-serif text-slate-100 mt-1">
                      {category.name}
                    </h2>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-5xl font-serif text-slate-800 font-bold hidden md:inline select-none leading-none"
                  >
                    {String(catIdx + 1).padStart(2, '0')}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                  {dishes.map((dish) => (
                    <MenuCard key={dish.id} dish={dish} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>

      {/* Nota de acompañamiento */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
        <div className="p-6 rounded-2xl bg-primary/10 border border-primary/25 inline-block">
          <p className="text-xs sm:text-sm text-primary-light font-semibold tracking-wide uppercase">
            Nota: {SITE_CONFIG.menuNote}
          </p>
        </div>
      </div>
    </div>
  );
}
