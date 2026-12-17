import { useState } from 'react';
import { ExternalLink, Play, Image as ImageIcon } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { resolveAssetUrl } from '../js/assetUrl';
import { InstagramIcon } from './SocialIcons';

export default function InstagramShowcase() {
  const [showRouteVideo, setShowRouteVideo] = useState(false);
  const { howToGetThere, promos } = SITE_CONFIG.instagramHighlights;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24 space-y-10">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <span className="text-xs font-bold tracking-[0.22em] text-primary uppercase font-sans">
          DESDE NUESTRO INSTAGRAM OFICIAL
        </span>
        <h2 className="text-3xl font-extrabold font-serif text-slate-100">
          Cómo Llegar y Novedades
        </h2>
        <p className="text-sm text-slate-300">
          Mira el recorrido real hacia la finca y las publicaciones oficiales de{' '}
          <a
            href={SITE_CONFIG.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline font-semibold"
          >
            @san_diegofinca
          </a>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Video guía de cómo llegar */}
        <article className="lg:col-span-6 glass-panel rounded-2xl overflow-hidden flex flex-col justify-between">
          <div className="relative aspect-[16/10] bg-bg-dark overflow-hidden">
            {showRouteVideo ? (
              <iframe
                title="Video de cómo llegar a San Diego Restaurante y Finca"
                src={howToGetThere.embedUrl}
                className="w-full h-full border-0"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                <img
                  src={resolveAssetUrl(howToGetThere.previewImage)}
                  alt={howToGetThere.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/90 via-bg-dark/30 to-transparent" />
                <button
                  type="button"
                  onClick={() => setShowRouteVideo(true)}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-primary text-bg-dark hover:bg-primary-light flex items-center justify-center shadow-2xl transition-transform hover:scale-105 cursor-pointer"
                  aria-label="Reproducir video de cómo llegar en Instagram"
                >
                  <Play className="w-7 h-7 fill-current ml-0.5" />
                </button>
              </>
            )}
          </div>

          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-primary">
                <InstagramIcon className="w-4 h-4" />
                Ruta de Acceso
              </span>
              {showRouteVideo && (
                <button
                  type="button"
                  onClick={() => setShowRouteVideo(false)}
                  className="text-xs text-slate-400 hover:text-primary cursor-pointer"
                >
                  Cerrar reproductor
                </button>
              )}
            </div>
            <h3 className="text-xl font-bold font-serif text-slate-100">{howToGetThere.title}</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{howToGetThere.description}</p>
            <a
              href={howToGetThere.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-primary text-bg-dark hover:bg-primary-light font-bold text-xs tracking-wider uppercase transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Ver Reel en Instagram
            </a>
          </div>
        </article>

        {/* Publicaciones oficiales de publicidad y carta */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
          {promos.map((item) => (
            <article
              key={item.id}
              className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col sm:flex-row h-full"
            >
              <div className="relative w-full sm:w-44 aspect-[4/3] sm:aspect-auto shrink-0 bg-bg-dark overflow-hidden">
                <img
                  src={resolveAssetUrl(item.previewImage)}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex flex-col justify-between gap-3 flex-1">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-primary">
                    <ImageIcon className="w-3.5 h-3.5" />
                    {item.badge}
                  </span>
                  <h3 className="text-lg font-bold font-serif text-slate-100">{item.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-primary hover:text-primary-light"
                >
                  Abrir publicación
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
