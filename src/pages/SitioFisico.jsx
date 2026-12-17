import installationsData from '../data/installations.json';
import { SITE_CONFIG } from '../data/siteConfig';
import { resolveAssetUrl } from '../js/assetUrl';
import { getWhatsAppGeneralLink, getWhatsAppInstallationLink } from '../js/whatsapp';
import { Phone, CheckCircle, Clock } from 'lucide-react';
import SiteMapCard from '../components/SiteMapCard';
import InstagramShowcase from '../components/InstagramShowcase';

export default function SitioFisico() {
  const mapEmbedUrl = import.meta.env.VITE_MAPS_EMBED_URL;
  const fincaMapEmbedUrl = import.meta.env.VITE_MAPS_FINCA_EMBED_URL;
  const directMapUrl = import.meta.env.VITE_MAPS_DIRECT_URL;

  return (
    <div className="bg-bg-dark min-h-screen pt-20 pb-20">
      <section className="relative h-[52vh] min-h-[360px] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <img
            src={resolveAssetUrl(SITE_CONFIG.siteHeroImage)}
            alt="San Diego Finca Campestre"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/90 via-bg-dark/75 to-bg-dark" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 animate-fade-in-up">
          <div className="flex items-center justify-center gap-2">
            <span className="h-[1px] w-6 bg-primary" />
            <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase font-sans">
              NUESTRO LUGAR
            </span>
            <span className="h-[1px] w-6 bg-primary" />
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold font-serif text-slate-100">Sitio Físico</h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-xl mx-auto leading-relaxed">
            Un espacio pensado para el disfrute, la diversión y los buenos momentos en familia.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <h2 className="text-3xl font-bold font-serif text-slate-100">Más que un restaurante</h2>
            <div className="h-1 w-12 bg-primary" />
            <p className="text-slate-300 leading-relaxed">
              San Diego es una finca recreativa y gastronómica pensada para que toda la familia
              disfrute de una experiencia completa. Te ofrecemos un escape natural con comida
              tradicional, piscinas y diversión en un ambiente acogedor.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm font-medium text-slate-200">
              {SITE_CONFIG.siteFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-2.5">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="glass-panel rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                <Clock className="w-4 h-4" />
                <span>Horarios de Atención</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                {SITE_CONFIG.schedules.map((item) => (
                  <div key={item.days}>
                    <p className="font-semibold text-slate-100">{item.days}</p>
                    <p className="text-slate-300">{item.hours}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <SiteMapCard
              fincaMapEmbedUrl={fincaMapEmbedUrl}
              mapEmbedUrl={mapEmbedUrl}
              directMapUrl={directMapUrl}
            />
          </div>
        </div>
      </section>

      <InstagramShowcase />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mb-24">
        <div className="text-center space-y-2 max-w-lg mx-auto">
          <h2 className="text-3xl font-extrabold font-serif text-slate-100">
            Nuestras Instalaciones
          </h2>
          <div className="h-0.5 w-12 bg-primary mx-auto my-2" />
          <p className="text-sm text-slate-300">
            Descubre los espacios disponibles para hacer única tu visita.
          </p>
        </div>

        {installationsData.map((inst, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={inst.id}
              className={`flex flex-col lg:flex-row items-center gap-10 lg:gap-16 ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              <div className="w-full lg:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden border border-primary/25 shadow-xl relative group shrink-0 bg-bg-card">
                <img
                  src={resolveAssetUrl(inst.image)}
                  alt={inst.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/60 via-transparent to-transparent opacity-60" />
              </div>

              <div className="w-full lg:w-1/2 space-y-5">
                <div className="space-y-2">
                  <span className="text-xs font-bold tracking-widest text-primary uppercase font-sans">
                    ESPACIO {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-serif text-slate-100">
                    {inst.name}
                  </h3>
                </div>
                <p className="text-slate-300 leading-relaxed">{inst.description}</p>
                <div className="pt-1">
                  <a
                    href={getWhatsAppInstallationLink(inst.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-primary text-primary hover:bg-primary hover:text-bg-dark transition-colors text-xs font-bold tracking-wider uppercase"
                  >
                    <Phone className="w-4 h-4" />
                    RESERVAR / CONSULTAR
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden py-14 px-6 sm:px-12 text-center border border-primary/25 shadow-2xl">
          <div className="absolute inset-0 z-0">
            <img
              src={resolveAssetUrl('/images/stock/banner-eventos.webp')}
              alt="Celebraciones y eventos en San Diego"
              className="w-full h-full object-cover opacity-20"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-bg-accent/90" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-100">
              ¿Planeas un evento o visita grupal?
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Atendemos celebraciones de cumpleaños, reuniones corporativas y eventos familiares.
              Consulta disponibilidad de espacios y menús por WhatsApp.
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppGeneralLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-bg-dark font-bold text-xs tracking-wider uppercase hover:bg-primary-light transition-colors shadow-lg shadow-primary/20"
              >
                <Phone className="w-4 h-4" />
                RESERVAR TU FECHA AHORA
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
