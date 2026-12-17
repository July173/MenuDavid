import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, Mail, MessageCircle } from 'lucide-react';
import { getWhatsAppGeneralLink } from '../js/whatsapp';
import { SITE_CONFIG } from '../data/siteConfig';
import { resolveAssetUrl } from '../js/assetUrl';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import LegalModal from './LegalModal';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [legalDoc, setLegalDoc] = useState(null);
  const directMapUrl = import.meta.env.VITE_MAPS_DIRECT_URL;

  return (
    <footer className="bg-bg-dark border-t border-primary/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Info (logo intacto) */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-primary/50 bg-white">
                <img
                  src={resolveAssetUrl(SITE_CONFIG.logoPath)}
                  alt="San Diego Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-lg font-bold tracking-widest text-primary font-serif">
                {SITE_CONFIG.brandName}
              </span>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Un rincón campestre para deleitar el paladar con la gastronomía tradicional colombiana y
              pasar momentos inolvidables en familia.
            </p>
            <div className="flex space-x-3 pt-1">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-300 hover:text-primary hover:bg-bg-accent transition-colors"
                aria-label="Instagram de San Diego"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-300 hover:text-primary hover:bg-bg-accent transition-colors"
                aria-label="Facebook de San Diego"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Enlaces */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-primary uppercase font-sans">
              ENLACES
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/menu', label: 'Nuestro Menú' },
                { to: '/sitio-fisico', label: 'Sitio Físico y Mapa' },
              ].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-slate-300 hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Horario de Atención */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-primary uppercase font-sans">
              HORARIO
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              {SITE_CONFIG.schedules.map((item) => (
                <li key={item.days} className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-slate-100">{item.days}</p>
                    <p className="text-xs text-slate-400">{item.hours}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider text-primary uppercase font-sans">
              CONTACTO Y UBICACIÓN
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span>{SITE_CONFIG.addressLabel}</span>
                  {directMapUrl && (
                    <a
                      href={directMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-xs text-primary hover:underline font-medium"
                    >
                      Abrir letrero de ingreso en Maps
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a
                  href={getWhatsAppGeneralLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  WhatsApp {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-primary transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-primary shrink-0" />
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Messenger: {SITE_CONFIG.messengerLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright & Legal */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-4">
          <p>
            &copy; {currentYear} San Diego Restaurante &amp; Finca. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { label: 'Términos y Condiciones', title: SITE_CONFIG.legal.termsTitle, sections: SITE_CONFIG.legal.termsSections },
              { label: 'Política de Privacidad', title: SITE_CONFIG.legal.privacyTitle, sections: SITE_CONFIG.legal.privacySections },
            ].map((doc) => (
              <button
                key={doc.label}
                type="button"
                onClick={() => setLegalDoc({ title: doc.title, sections: doc.sections })}
                className="hover:text-primary transition-colors cursor-pointer py-1"
              >
                {doc.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <LegalModal
        isOpen={Boolean(legalDoc)}
        title={legalDoc?.title}
        sections={legalDoc?.sections}
        onClose={() => setLegalDoc(null)}
      />
    </footer>
  );
}
