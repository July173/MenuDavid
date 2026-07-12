import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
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

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-dark border-t border-primary/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-primary/45">
                <img 
                  src="/logodavid.jpg" 
                  alt="San Diego Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-lg font-bold tracking-widest text-primary font-serif">
                SAN DIEGO
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-light">
              Un rincón campestre para deleitar el paladar con la gastronomía tradicional colombiana y pasar momentos inolvidables en familia.
            </p>
            <div className="flex space-x-4 pt-2">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer" 
                className="text-slate-400 hover:text-primary transition-colors duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="text-slate-400 hover:text-primary transition-colors duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a 
                href="mailto:contacto@fincasandiego.com" 
                className="text-slate-400 hover:text-primary transition-colors duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-primary uppercase font-sans">
              ENLACES
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-slate-400 hover:text-primary transition-colors duration-300">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/menu" className="text-slate-400 hover:text-primary transition-colors duration-300">
                  Nuestro Menú
                </Link>
              </li>
              <li>
                <Link to="/sitio-fisico" className="text-slate-400 hover:text-primary transition-colors duration-300">
                  Sitio Físico
                </Link>
              </li>
            </ul>
          </div>

          {/* Horario de Atención */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-primary uppercase font-sans">
              HORARIO
            </h4>
            <ul className="space-y-3 text-sm text-slate-400 font-light">
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-200">Martes a Domingo</p>
                  <p className="text-xs">11:00 AM - 6:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-200">Lunes</p>
                  <p className="text-xs">Cerrado (A menos que sea festivo: 11:00 AM - 6:00 PM)</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-primary uppercase font-sans">
              CONTACTO
            </h4>
            <ul className="space-y-3 text-sm text-slate-400 font-light">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>Vía principal campestre, Km 5, Valle del Cauca, Colombia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a 
                  href={getWhatsAppGeneralLink()} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors duration-300"
                >
                  Pedir / Reservar por WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright divider */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {currentYear} San Diego Restaurante & Finca. Todos los derechos reservados.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-primary transition-colors duration-300 cursor-pointer">
              Términos y Condiciones
            </span>
            <span className="hover:text-primary transition-colors duration-300 cursor-pointer">
              Política de Privacidad
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
