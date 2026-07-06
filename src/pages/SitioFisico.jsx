import installationsData from '../data/installations.json';
import { getWhatsAppGeneralLink, getWhatsAppInstallationLink } from '../js/whatsapp';
import { MapPin, Phone, CheckCircle, Info } from 'lucide-react';

export default function SitioFisico() {
  const mapEmbedUrl = import.meta.env.VITE_MAPS_EMBED_URL;

  return (
    <div className="bg-bg-dark min-h-screen pt-20 pb-20">
      {/* Hero Section */}
      <div className="relative h-[55vh] flex items-center justify-center overflow-hidden mb-16">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1920" 
            alt="San Diego Club Campestre" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/90 via-bg-dark/75 to-bg-dark" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-4 animate-fade-in-up">
          <div className="flex items-center justify-center gap-1.5">
            <span className="h-[1px] w-6 bg-primary" />
            <span className="text-xs font-bold tracking-[0.25em] text-primary uppercase font-sans">
              NUESTRO LUGAR
            </span>
            <span className="h-[1px] w-6 bg-primary" />
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold font-serif text-slate-100">
            Sitio <span className="text-primary italic">Físico</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 font-light max-w-xl mx-auto leading-relaxed">
            Un espacio pensado para el disfrute, la diversión y los buenos momentos en familia.
          </p>
        </div>
      </div>

      {/* Main Info Block and Map */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Text Description */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <h2 className="text-3xl font-bold font-serif text-slate-100">
              Más que un restaurante
            </h2>
            <div className="h-1 w-12 bg-primary" />
            <p className="text-slate-300 font-light leading-relaxed">
              San Diego es un club recreativo y gastronómico pensado para que toda la familia disfrute de una experiencia completa. Ubicado en una zona privilegiada, te ofrecemos un escape del ruido de la ciudad sin alejarte demasiado.
            </p>
            <p className="text-slate-300 font-light leading-relaxed">
              Disfruta de nuestros platos tradicionales, relájate en las piscinas, entrena en nuestra cancha o compite amistosamente en las pistas de bolirana. En San Diego, el plan perfecto está asegurado de viernes a domingos.
            </p>
            
            {/* Quick checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-sm font-sans font-medium text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span>Excelente parqueadero privado</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span>Seguridad privada y cercado</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span>Zonas campestres y al aire libre</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                <span>Menú de platos calientes todo el día</span>
              </div>
            </div>
          </div>

          {/* Quick Location Map Widget */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="glass-panel p-6 rounded-2xl h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-100 font-sans tracking-wide">
                      UBICACIÓN
                    </h3>
                    <p className="text-xs text-slate-400">Colombia</p>
                  </div>
                </div>
                <p className="text-xs text-slate-400 font-light leading-relaxed mb-6">
                  Estamos ubicados en una zona estratégica, de fácil acceso campestre. Puedes llegar directamente siguiendo las coordenadas en el mapa adjunto.
                </p>
              </div>

              {/* Embedded Interactive Map */}
              <div className="w-full aspect-video rounded-xl overflow-hidden border border-primary/20 bg-bg-accent shadow-md">
                {mapEmbedUrl ? (
                  <iframe
                    title="Ubicación San Diego Club"
                    src={mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 text-center text-slate-500 text-xs">
                    <Info className="w-5 h-5 text-primary mr-2" />
                    Ubicación no configurada. Edita el archivo .env
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6 detailed installations (alternating left/right layout on desktop) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 mb-24">
        <div className="text-center space-y-2 max-w-lg mx-auto mb-16">
          <h2 className="text-3xl font-extrabold font-serif text-slate-100">
            Nuestras <span className="text-primary italic">Instalaciones</span>
          </h2>
          <div className="h-0.5 w-12 bg-primary mx-auto my-2" />
          <p className="text-sm text-slate-400 font-light">
            Descubre todos los espacios que tenemos disponibles para hacer única tu visita.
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
              {/* Image Block */}
              <div className="w-full lg:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden border border-primary/20 shadow-xl relative group shrink-0">
                <img 
                  src={inst.image} 
                  alt={inst.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/60 via-transparent to-transparent opacity-60" />
              </div>

              {/* Text Block */}
              <div className="w-full lg:w-1/2 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-bold tracking-widest text-primary uppercase font-sans">
                    INSTALACIÓN {index + 1}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold font-serif text-slate-100">
                    {inst.name}
                  </h3>
                </div>
                <p className="text-slate-300 font-light leading-relaxed">
                  {inst.description}
                </p>
                <div className="pt-2">
                  <a
                    href={getWhatsAppInstallationLink(inst.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-primary text-primary hover:bg-primary hover:text-bg-dark transition-all duration-300 text-sm font-bold tracking-wider hover:shadow-lg hover:shadow-primary/20"
                  >
                    <Phone className="w-4 h-4" />
                    RESERVAR / CONSULTAR
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reservation Banner at the bottom */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden py-16 px-6 sm:px-12 text-center border border-primary/20 shadow-2xl">
          {/* Background overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200" 
              alt="Reservations banner background" 
              className="w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-bg-accent/90" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-100">
              ¿Planeas un evento o visita grupal?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
              Atendemos celebraciones de cumpleaños, reuniones corporativas y eventos familiares. Consulta disponibilidad de espacios y menús especiales por WhatsApp.
            </p>
            <div className="pt-4">
              <a
                href={getWhatsAppGeneralLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-bg-dark font-bold text-sm tracking-wider hover:bg-primary-light transition-all duration-300 shadow-lg shadow-primary/20"
              >
                <Phone className="w-5 h-5" />
                RESERVAR TU FECHA AHORA
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
