import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { getWhatsAppGeneralLink } from '../js/whatsapp';
import { SITE_CONFIG } from '../data/siteConfig';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

export default function MobileNavDrawer({ navLinks, currentPath, onNavigate }) {
  return (
    <div className="md:hidden px-3 pt-2 pb-5 space-y-1 bg-bg-dark/98 border-b border-primary/25 backdrop-blur-lg">
      {navLinks.map((link) => {
        const Icon = link.icon;
        const active = currentPath === link.path;
        return (
          <Link
            key={link.name}
            to={link.path}
            onClick={onNavigate}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold tracking-wider transition-colors ${
              active
                ? 'bg-primary/15 text-primary border-l-4 border-primary'
                : 'text-slate-200 hover:bg-bg-accent hover:text-primary'
            }`}
          >
            <Icon className="w-5 h-5" />
            {link.name}
          </Link>
        );
      })}

      <div className="pt-3 px-1">
        <a
          href={getWhatsAppGeneralLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-primary text-bg-dark hover:bg-primary-light transition-colors text-sm font-bold tracking-wider"
        >
          <Phone className="w-4 h-4" />
          RESERVAR POR WHATSAPP
        </a>
      </div>

      <div className="flex justify-center gap-6 pt-3 mt-2 border-t border-slate-800">
        <a
          href={SITE_CONFIG.social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-300 hover:text-primary flex items-center gap-2 text-xs font-semibold py-2"
        >
          <InstagramIcon className="w-4 h-4" />
          Instagram
        </a>
        <a
          href={SITE_CONFIG.social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="text-slate-300 hover:text-primary flex items-center gap-2 text-xs font-semibold py-2"
        >
          <FacebookIcon className="w-4 h-4" />
          Facebook
        </a>
      </div>
    </div>
  );
}
