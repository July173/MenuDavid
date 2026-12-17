import { Link } from 'react-router-dom';
import { UtensilsCrossed, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[80vh] bg-bg-dark flex items-center justify-center px-4 pt-28 pb-16">
      <div className="max-w-md w-full glass-panel rounded-3xl p-8 text-center space-y-6">
        <span className="inline-block text-xs font-bold tracking-[0.25em] text-primary uppercase">
          Error 404
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-serif text-slate-100">
          Página no encontrada
        </h1>
        <p className="text-sm text-slate-300 leading-relaxed">
          La ruta que buscas no existe en nuestra carta digital. Puedes volver al inicio o explorar
          nuestros platos.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-bg-dark font-bold text-xs tracking-wider uppercase hover:bg-primary-light transition-colors"
          >
            <Home className="w-4 h-4" />
            Ir al Inicio
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-primary/40 text-primary font-bold text-xs tracking-wider uppercase hover:bg-primary/10 transition-colors"
          >
            <UtensilsCrossed className="w-4 h-4" />
            Ver Menú
          </Link>
        </div>
      </div>
    </section>
  );
}
