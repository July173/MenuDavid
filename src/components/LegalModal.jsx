import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function LegalModal({ isOpen, title, sections = [], onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0A0E17]/95 backdrop-blur-md p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl bg-[#121824] border border-primary/35 shadow-2xl p-6 sm:p-8 space-y-5 animate-scale-up"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <h2 id="legal-modal-title" className="text-2xl font-bold font-serif text-primary">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-bg-accent text-slate-200 hover:bg-primary hover:text-bg-dark flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Cerrar aviso legal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1 text-sm text-slate-300 leading-relaxed">
          {sections.map((section) => (
            <div key={section.heading} className="space-y-1">
              <h3 className="font-semibold text-slate-100">{section.heading}</h3>
              <p className="text-slate-300/90 font-normal">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-primary text-bg-dark font-bold text-xs tracking-wider uppercase hover:bg-primary-light transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
