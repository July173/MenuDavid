import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, UtensilsCrossed, MapPin, Compass, ShoppingBag } from 'lucide-react';
import { getWhatsAppGeneralLink } from '../js/whatsapp';
import { SITE_CONFIG } from '../data/siteConfig';
import { resolveAssetUrl } from '../js/assetUrl';
import { useCart } from '../hooks/useCart';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import MobileNavDrawer from './MobileNavDrawer';

const NAV_LINKS = [
  { name: 'INICIO', path: '/', icon: Compass },
  { name: 'MENÚ', path: '/menu', icon: UtensilsCrossed },
  { name: 'SITIO FÍSICO', path: '/sitio-fisico', icon: MapPin },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isHomeTop = location.pathname === '/' && !scrolled && !isOpen;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[90] transition-colors duration-300 ${
        isHomeTop
          ? 'bg-gradient-to-b from-bg-dark/85 to-transparent py-4'
          : 'bg-bg-dark/95 backdrop-blur-md py-3 shadow-lg border-b border-primary/20'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14">
          <Link to="/" className="flex items-center space-x-3 group shrink-0">
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-primary/70 group-hover:border-primary transition-colors bg-white">
              <img
                src={resolveAssetUrl(SITE_CONFIG.logoPath)}
                alt="Logo San Diego Restaurante y Finca"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-bold tracking-widest text-primary font-serif group-hover:text-primary-light transition-colors">
                {SITE_CONFIG.brandName}
              </span>
              <span className="text-[10px] tracking-[0.2em] text-slate-300 font-sans">
                {SITE_CONFIG.subtitle}
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs lg:text-sm font-semibold tracking-wider font-sans flex items-center gap-1.5 py-2 border-b-2 transition-colors ${
                    active
                      ? 'text-primary border-primary'
                      : 'text-slate-200 border-transparent hover:text-primary'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.name}
                </Link>
              );
            })}

            <div className="flex items-center space-x-3 border-l border-slate-700/70 pl-5">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-300 hover:text-primary transition-colors"
                aria-label="Instagram de San Diego"
              >
                <InstagramIcon className="w-[18px] h-[18px]" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-slate-300 hover:text-primary transition-colors"
                aria-label="Facebook de San Diego"
              >
                <FacebookIcon className="w-[18px] h-[18px]" />
              </a>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={openCart}
                className="relative flex items-center justify-center w-10 h-10 rounded-full bg-bg-card border border-primary/40 text-primary hover:bg-primary hover:text-bg-dark transition-colors cursor-pointer"
                aria-label={`Abrir comanda, ${totalItems} productos`}
              >
                <ShoppingBag className="w-4 h-4" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[11px] font-bold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              <a
                href={getWhatsAppGeneralLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-bg-dark transition-colors text-xs font-bold tracking-wider"
              >
                <Phone className="w-3.5 h-3.5" />
                RESERVAS
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={openCart}
              className="relative w-11 h-11 rounded-full bg-bg-card border border-primary/35 text-primary flex items-center justify-center cursor-pointer"
              aria-label={`Abrir comanda, ${totalItems} productos`}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[11px] font-bold flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="w-11 h-11 rounded-lg text-slate-200 hover:text-primary flex items-center justify-center cursor-pointer"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <MobileNavDrawer
          navLinks={NAV_LINKS}
          currentPath={location.pathname}
          onNavigate={() => setIsOpen(false)}
        />
      )}
    </nav>
  );
}
