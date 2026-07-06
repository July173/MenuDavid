import { useState, useEffect, useRef } from 'react';
import menuData from '../data/menu.json';
import MenuCard from '../components/MenuCard';
import { filterDishesByCategory, searchDishes } from '../js/menuHelper';
import { Search, ChevronDown, Check } from 'lucide-react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('entradas');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSticky, setIsSticky] = useState(false);
  const categoriesRef = useRef(null);
  const sectionsRef = useRef({});

  // Monitor scroll to stick the category bar and highlight the active section
  useEffect(() => {
    const categoriesBar = categoriesRef.current;
    if (!categoriesBar) return;

    const initialTop = categoriesBar.getBoundingClientRect().top + window.scrollY - 80;

    const handleScroll = () => {
      // Sticky check
      if (window.scrollY >= initialTop) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }

      // Active category section highlight during scroll
      const scrollPosition = window.scrollY + 200;
      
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

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCategoryClick = (categoryId) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(categoryId);
    if (element) {
      const offset = 140; // Height of sticky elements
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Filtered dishes when searching
  const searchedDishes = searchQuery 
    ? searchDishes(menuData.dishes, searchQuery)
    : menuData.dishes;

  return (
    <div className="bg-bg-dark min-h-screen pt-24 pb-20">
      {/* Menu Header Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-1.5">
            <span className="h-[1px] w-6 bg-primary" />
            <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase font-sans">
              CARTA
            </span>
            <span className="h-[1px] w-6 bg-primary" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-serif text-slate-100">
            Nuestro <span className="text-primary italic">Menú</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-400 font-light leading-relaxed">
            Sabores auténticos de Colombia preparados con ingredientes frescos y recetas de tradición.
          </p>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
          <input
            type="text"
            placeholder="Buscar plato o ingrediente... (ej. Hamburguesa, patacón)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-bg-card border border-primary/20 hover:border-primary/40 focus:border-primary focus:outline-none rounded-xl text-slate-200 placeholder-slate-500 text-sm font-sans transition-all duration-300 shadow-lg"
          />
        </div>
      </div>

      {/* Sticky Category Scroller */}
      {!searchQuery && (
        <div 
          ref={categoriesRef}
          className={`z-40 transition-all duration-300 ${
            isSticky 
              ? 'fixed top-[79px] left-0 right-0 bg-bg-dark/95 backdrop-blur-md border-b border-primary/20 py-3 shadow-md' 
              : 'relative mb-12 border-y border-slate-800/60 py-4'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex space-x-6 overflow-x-auto scrollbar-hide py-1 px-2 mask-image">
              {menuData.categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryClick(category.id)}
                  className={`text-xs font-bold tracking-wider font-sans whitespace-nowrap px-4 py-2 rounded-full transition-all duration-300 uppercase ${
                    activeCategory === category.id
                      ? 'bg-primary text-bg-dark shadow-md shadow-primary/20'
                      : 'text-slate-400 hover:text-primary hover:bg-bg-accent/40'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Menu Categories and Dishes Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {searchQuery ? (
          /* Search Results Layout */
          <div className="space-y-6">
            <h2 className="text-xl font-serif text-slate-300">
              Resultados de búsqueda ({searchedDishes.length})
            </h2>
            {searchedDishes.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {searchedDishes.map((dish) => (
                  <MenuCard key={dish.id} dish={dish} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-bg-card rounded-2xl border border-dashed border-slate-800">
                <p className="text-slate-400 font-light">No encontramos platos que coincidan con tu búsqueda.</p>
              </div>
            )}
          </div>
        ) : (
          /* Structured Categories Layout */
          menuData.categories.map((category, catIdx) => {
            const dishes = filterDishesByCategory(menuData.dishes, category.id);
            if (dishes.length === 0) return null;

            return (
              <section 
                key={category.id} 
                id={category.id}
                className="scroll-mt-36"
              >
                {/* Category Header */}
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-slate-800 pb-4 mb-8 gap-4">
                  <div>
                    <span className="text-xs font-bold tracking-[0.2em] text-primary uppercase font-sans">
                      {category.tagline}
                    </span>
                    <h2 className="text-3xl font-extrabold font-serif text-slate-100 mt-1">
                      {category.name}
                    </h2>
                  </div>
                  {/* Decorative index indicator */}
                  <span className="text-5xl font-serif text-slate-800 font-bold hidden md:inline select-none leading-none">
                    {String(catIdx + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Dishes Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {dishes.map((dish) => (
                    <MenuCard key={dish.id} dish={dish} />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>

      {/* Food Accompaniment Notice */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-center">
        <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 inline-block">
          <p className="text-sm text-primary font-medium tracking-wide">
            💡 NOTA: TODOS LOS PLATOS FUERTES VIENEN ACOMPAÑADOS CON SOPA DE LA CASA
          </p>
        </div>
      </div>
    </div>
  );
}
