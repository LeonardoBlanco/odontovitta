"use client";

import React from "react";
import { TREATMENTS, Treatment } from "@/data/siteData";
import { Sparkles, Sun, ShieldCheck, Smile, Activity, HeartHandshake, ArrowRight, MessageCircle } from "lucide-react";

interface TreatmentsSectionProps {
  onSelectTreatment: (treatment: Treatment) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  onSelectTreatment,
}) => {
  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case "Sparkles": return Sparkles;
      case "Sun": return Sun;
      case "ShieldCheck": return ShieldCheck;
      case "Smile": return Smile;
      case "Activity": return Activity;
      case "HeartHandshake": return HeartHandshake;
      default: return Sparkles;
    }
  };

  return (
    <section 
      id="tratamentos" 
      className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden"
    >
      {/* Decorative blurred background shapes */}
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-24 w-96 h-96 bg-brand-cyan/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-100/90 text-brand-primary rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Especialidades Médicas
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-brand-dark tracking-tight">
            Tratamentos para cuidar do seu sorriso{" "}
            <span className="text-gradient-cyan">por completo.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Tecnologia de ponta e precisão diagnóstica para oferecer tratamentos seguros, indolores e esteticamente perfeitos.
          </p>
        </div>

        {/* CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TREATMENTS.map((treatment) => {
            const IconComp = getIconComponent(treatment.iconName);
            const treatmentWhatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(`Olá! Gostaria de agendar uma consulta para ${treatment.title} na OdontoVitta.`)}`;

            return (
              <div
                key={treatment.id}
                className="group relative bg-white rounded-3xl p-8 border border-slate-200/80 shadow-soft hover:shadow-premium hover:-translate-y-1.5 hover:border-brand-sky/40 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Top Subtle Shimmer / Glow on Hover */}
                <div className="absolute -top-24 -right-24 w-40 h-40 bg-gradient-to-br from-brand-sky/20 to-brand-cyan/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                <div>
                  {/* ICON */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-sky/10 to-brand-cyan/10 text-brand-primary flex items-center justify-center mb-6 group-hover:bg-gradient-to-tr group-hover:from-brand-primary group-hover:to-brand-cyan group-hover:text-white transition-all duration-300 shadow-xs">
                    <IconComp className="w-7 h-7" />
                  </div>

                  {/* TITLE */}
                  <h3 className="text-xl font-bold font-heading text-slate-900 mb-3 group-hover:text-brand-primary transition-colors">
                    {treatment.title}
                  </h3>

                  {/* SHORT DESCRIPTION */}
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {treatment.shortDescription}
                  </p>
                </div>

                {/* BOTTOM ACTIONS */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => onSelectTreatment(treatment)}
                    className="text-xs font-semibold text-brand-primary hover:text-brand-dark flex items-center gap-1.5 transition-colors group/btn"
                  >
                    <span>Saiba mais</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>

                  <a
                    href={treatmentWhatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1.5 bg-gradient-to-r from-brand-primary to-brand-cyan hover:from-brand-dark hover:to-brand-primary text-white text-xs font-semibold rounded-xl transition-all flex items-center gap-1.5 shadow-xs hover:shadow-cyan/20 active:scale-95"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white" />
                    <span>Agendar</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
