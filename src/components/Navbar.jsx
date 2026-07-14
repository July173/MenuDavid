import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, UtensilsCrossed, MapPin, Compass } from 'lucide-react';
import { getWhatsAppGeneralLink } from '../js/whatsapp';

function FacebookIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'INICIO', path: '/', icon: Compass },
    { name: 'MENÚ', path: '/menu', icon: UtensilsCrossed },
    { name: 'SITIO FÍSICO', path: '/sitio-fisico', icon: MapPin },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-bg-dark/95 backdrop-blur-md py-3 shadow-lg border-b border-primary/20' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-primary/60 group-hover:border-primary transition-colors duration-300">
              <img 
                src="/logodavid.jpg" 
                alt="San Diego Logo" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=100";
                }}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-widest text-primary font-serif group-hover:text-primary-light transition-colors duration-300">
                SAN DIEGO
              </span>
              <span className="text-[10px] tracking-[0.2em] text-slate-400 font-sans">
                RESTAURANTE & FINCA
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-semibold tracking-wider font-sans flex items-center gap-1.5 transition-all duration-300 hover:text-primary ${
                    active 
                      ? 'text-primary border-b-2 border-primary pb-1' 
                      : 'text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.name}
                </Link>
              );
            })}

            {/* Social media icons */}
            <div className="flex items-center space-x-3.5 border-l border-slate-700/60 pl-6 h-5">
              <a 
                href="https://www.instagram.com/san_diegofinca/?utm_source=ig_web_button_share_sheet" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-400 hover:text-primary transition-colors duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-[18px] h-[18px]" />
              </a>
              <a 
                href="https://www.facebook.com/share/14ictCJNF33/?mibextid=wwXIfr" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-slate-400 hover:text-primary transition-colors duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-[18px] h-[18px]" />
              </a>
            </div>
            
            {/* CTA Button */}
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary text-primary hover:bg-primary hover:text-bg-dark transition-all duration-300 text-sm font-bold tracking-wider hover:shadow-lg hover:shadow-primary/20"
            >
              <Phone className="w-4 h-4" />
              RESERVAS
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-primary focus:outline-none p-2 transition-colors duration-300"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${
        isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <div className="px-2 pt-2 pb-4 space-y-1 bg-bg-dark/95 border-b border-primary/20 backdrop-blur-lg">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-base font-semibold tracking-wider transition-colors duration-300 ${
                  active 
                    ? 'bg-primary/10 text-primary border-l-4 border-primary' 
                    : 'text-slate-300 hover:bg-bg-accent hover:text-primary'
                }`}
              >
                <Icon className="w-5 h-5" />
                {link.name}
              </Link>
            );
          })}
          
          <div className="px-4 pt-4">
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-lg bg-primary text-bg-dark hover:bg-primary-dark transition-all duration-300 text-base font-bold tracking-wider shadow-lg shadow-primary/10"
            >
              <Phone className="w-5 h-5" />
              RESERVAR POR WHATSAPP
            </a>
          </div>

          {/* Mobile Social Links */}
          <div className="flex justify-center gap-6 py-4 mt-2 border-t border-slate-800/60">
            <a 
              href="https://www.instagram.com/san_diegofinca/?utm_source=ig_web_button_share_sheet" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-primary transition-colors duration-300 flex items-center gap-2 text-sm font-semibold tracking-wide"
            >
              <InstagramIcon className="w-5 h-5" />
              Instagram
            </a>
            <a 
              href="https://www.facebook.com/share/14ictCJNF33/?mibextid=wwXIfr" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-400 hover:text-primary transition-colors duration-300 flex items-center gap-2 text-sm font-semibold tracking-wide"
            >
              <FacebookIcon className="w-5 h-5" />
              Facebook
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
