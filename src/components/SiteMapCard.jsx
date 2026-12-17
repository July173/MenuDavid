import { useState } from 'react';
import { MapPin, Info, ExternalLink, Map, Eye } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function SiteMapCard({ fincaMapEmbedUrl, mapEmbedUrl, directMapUrl }) {
  const [viewMode, setViewMode] = useState(fincaMapEmbedUrl ? 'finca' : 'street');
  const activeSrc = viewMode === 'street' && mapEmbedUrl ? mapEmbedUrl : fincaMapEmbedUrl || mapEmbedUrl;

  return (
    <div className="relative z-0 glass-panel p-6 rounded-2xl h-full flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/15 rounded-xl flex items-center justify-center text-primary">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 font-sans tracking-wide text-sm">
                UBICACIÓN: FINCA SAN DIEGO
              </h3>
              <p className="text-xs text-slate-300">{SITE_CONFIG.defaultRegionLabel}</p>
            </div>
          </div>

          <div className="inline-flex rounded-xl bg-bg-dark/80 border border-slate-700 p-1">
            {fincaMapEmbedUrl && (
              <button
                type="button"
                onClick={() => setViewMode('finca')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'finca'
                    ? 'bg-primary text-bg-dark'
                    : 'text-slate-300 hover:text-primary'
                }`}
              >
                <Map className="w-3.5 h-3.5" />
                Mapa
              </button>
            )}
            {mapEmbedUrl && (
              <button
                type="button"
                onClick={() => setViewMode('street')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'street'
                    ? 'bg-primary text-bg-dark'
                    : 'text-slate-300 hover:text-primary'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                Letrero
              </button>
            )}
          </div>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">{SITE_CONFIG.locationHint}</p>
      </div>

      <div className="relative z-0 w-full aspect-[4/3] rounded-xl overflow-hidden border border-primary/25 bg-bg-accent shadow-md isolate">
        {activeSrc ? (
          <iframe
            key={viewMode}
            title={
              viewMode === 'street'
                ? 'Vista de calle letrero de ingreso San Diego Finca'
                : 'Mapa oficial de Finca SAN Diego en Google Maps'
            }
            src={activeSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allow="accelerometer; gyroscope; fullscreen"
            allowFullScreen
            loading="eager"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4 text-center text-slate-300 text-xs">
            <Info className="w-5 h-5 text-primary mr-2" />
            Ubicación no configurada en variables de entorno.
          </div>
        )}
      </div>

      {directMapUrl && (
        <a
          href={directMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-accent-blue hover:bg-accent-blue-hover text-slate-100 text-xs font-bold tracking-wider uppercase transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Abrir Finca SAN Diego en Google Maps
        </a>
      )}
    </div>
  );
}
