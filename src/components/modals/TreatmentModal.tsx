import React from "react";
import { X, CheckCircle2, Clock, Users, MessageCircle, Sparkles } from "lucide-react";
import { Treatment } from "@/data/siteData";
import Image from "next/image";

interface TreatmentModalProps {
  treatment: Treatment | null;
  onClose: () => void;
}

export const TreatmentModal: React.FC<TreatmentModalProps> = ({
  treatment,
  onClose,
}) => {
  if (!treatment) return null;

  const treatmentWhatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(`Olá! Gostaria de agendar uma consulta para ${treatment.title} na OdontoVitta.`)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/60 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white shadow-2xl rounded-3xl border border-slate-100 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-slate-500 hover:text-slate-900 rounded-full bg-white/80 hover:bg-white backdrop-blur shadow transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Hero Image */}
        <div className="relative h-56 sm:h-64 w-full bg-slate-100 overflow-hidden">
          <Image
            src={treatment.image}
            alt={treatment.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium mb-2 border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              OdontoVitta Premium Care
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-heading">{treatment.title}</h3>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-slate-600 text-base leading-relaxed">
            {treatment.fullDescription}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-sky-50/60 p-4 rounded-2xl border border-sky-100">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-white text-brand-primary rounded-xl shadow-xs shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase text-slate-600">Duração estimada</span>
                <span className="text-sm font-medium text-slate-800">{treatment.duration}</span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 bg-white text-brand-primary rounded-xl shadow-xs shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-xs font-semibold uppercase text-slate-600">Indicado para</span>
                <span className="text-sm font-medium text-slate-800">{treatment.idealFor}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-3">
              Diferenciais do procedimento na OdontoVitta
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {treatment.features.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-slate-700 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center gap-4">
            <a
              href={treatmentWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:flex-1 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Agendar pelo WhatsApp</span>
            </a>
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
