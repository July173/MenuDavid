import { Link } from 'react-router-dom';
import { UtensilsCrossed, Sparkles, Award, Clock, MapPin, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const ICONS = {
  utensils: UtensilsCrossed,
  sparkles: Sparkles,
  award: Award,
};

export default function HomeHighlights() {
  return (
    <section className="relative z-10 bg-bg-dark border-t border-primary/20 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SITE_CONFIG.highlights.map((item) => {
            const Icon = ICONS[item.icon] || UtensilsCrossed;
            return (
              <div
                key={item.id}
                className="glass-panel glass-panel-hover rounded-2xl p-7 text-center flex flex-col items-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center text-primary">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-lg font-bold font-serif tracking-wider text-primary">
                  {item.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 w-full">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div className="text-sm space-y-1">
                <p className="font-semibold text-slate-100">Horarios de Atención</p>
                {SITE_CONFIG.schedules.map((item) => (
                  <p key={item.days} className="text-xs text-slate-300">
                    <span className="font-semibold text-primary-light">{item.days}:</span> {item.hours}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div className="text-sm space-y-1">
                <p className="font-semibold text-slate-100">Nuestra Finca Campestre</p>
                <p className="text-xs text-slate-300">{SITE_CONFIG.addressLabel}</p>
                <p className="text-xs text-slate-400">{SITE_CONFIG.menuNote}</p>
              </div>
            </div>
          </div>

          <Link
            to="/sitio-fisico"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent-blue hover:bg-accent-blue-hover text-slate-100 text-xs font-bold tracking-wider uppercase transition-colors shrink-0"
          >
            Ver Mapa e Instalaciones
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
