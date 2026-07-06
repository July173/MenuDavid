import { Link } from 'react-router-dom';
import { UtensilsCrossed, MapPin, MessageSquare, ShieldCheck, Sparkles, Award } from 'lucide-react';
import { getWhatsAppGeneralLink } from '../js/whatsapp';

export default function Inicio() {
  return (
    <div className="relative min-h-screen flex flex-col justify-between">
      {/* Background Hero Image with dark overlays */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920" 
          alt="Restaurante San Diego Background" 
          className="w-full h-full object-cover"
        />
        {/* Deep dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark/90 via-bg-dark/80 to-bg-dark" />
      </div>

      {/* Hero Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex flex-col justify-center pt-32 pb-16 text-center">
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in-up">
          {/* Subtitle Accent */}
          <div className="flex items-center justify-center gap-2">
            <span className="h-[1px] w-8 bg-primary" />
            <span className="text-xs font-bold tracking-[0.3em] text-primary uppercase font-sans">
              RESTAURANTE & CLUB
            </span>
            <span className="h-[1px] w-8 bg-primary" />
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-slate-100 font-serif leading-tight">
            Bienvenidos a <br />
            <span className="text-primary italic font-serif">San Diego</span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-2xl mx-auto">
            Sabores auténticos de Colombia, un lugar donde la buena mesa se encuentra con la diversión para toda la familia.
          </p>
          
          <div className="h-[2px] w-12 bg-primary mx-auto my-6" />

          {/* 3 Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 pt-4">
            {/* Ver Menú Button (Yellow) */}
            <Link
              to="/menu"
              className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-xl bg-primary text-bg-dark font-bold text-sm tracking-wider hover:bg-primary-light transition-all duration-300 shadow-lg shadow-primary/20 transform hover:-translate-y-0.5 hover-glow-gold"
            >
              <UtensilsCrossed className="w-5 h-5" />
              VER MENÚ
            </Link>

            {/* Sitio Físico Button (Blue) */}
            <Link
              to="/sitio-fisico"
              className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-xl bg-accent-blue text-slate-100 font-bold text-sm tracking-wider hover:bg-accent-blue-hover transition-all duration-300 shadow-lg shadow-accent-blue/20 transform hover:-translate-y-0.5"
            >
              <MapPin className="w-5 h-5" />
              SITIO FÍSICO
            </Link>

            {/* WhatsApp Button (White Border) */}
            <a
              href={getWhatsAppGeneralLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-xl border border-slate-100/30 text-slate-100 font-bold text-sm tracking-wider hover:bg-slate-100/10 hover:border-slate-100 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-5 h-5 text-primary" />
              WHATSAPP
            </a>
          </div>
        </div>
      </div>

      {/* Summary Row Section (Gastronomía, Diversión, Reservas) */}
      <div className="relative z-10 bg-bg-accent/40 border-t border-primary/20 backdrop-blur-sm py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1: Gastronomía */}
            <div className="flex flex-col items-center text-center p-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                <UtensilsCrossed className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-serif tracking-wider text-primary">
                GASTRONOMÍA
              </h3>
              <p className="text-sm text-slate-400 font-light leading-relaxed">
                Platos típicos colombianos, parrilla, mariscos y más, preparados con ingredientes frescos y recetas de tradición.
              </p>
            </div>

            {/* Feature 2: Diversión */}
            <div className="flex flex-col items-center text-center p-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-serif tracking-wider text-primary">
                DIVERSIÓN
              </h3>
              <p className="text-sm text-slate-400 font-light leading-relaxed">
                Piscinas para adultos y niños, bolirana, cancha de fútbol y espacios pensados para el disfrute de toda la familia.
              </p>
            </div>

            {/* Feature 3: Reservas */}
            <div className="flex flex-col items-center text-center p-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-serif tracking-wider text-primary">
                RESERVAS
              </h3>
              <p className="text-sm text-slate-400 font-light leading-relaxed">
                Contáctanos por WhatsApp para reservar tu mesa o consultar disponibilidad. Estamos listos para atenderte.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
