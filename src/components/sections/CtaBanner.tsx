import React from "react";
import Image from "next/image";
import { Sparkles, MessageCircle, ArrowRight } from "lucide-react";

export const CtaBanner: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-[2.5rem] bg-gradient-to-r from-brand-dark via-brand-navy to-brand-petroleum text-white p-8 sm:p-14 lg:p-20 shadow-2xl overflow-hidden border border-white/10">
          
          {/* Background Background Image Overlay */}
          <div className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none">
            <Image
              src="/images/hero-dentist.png"
              alt="OdontoVitta Background"
              fill
              className="object-cover"
            />
          </div>

          {/* Glowing Radial Circles */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-cyan/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-primary/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-6 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider text-brand-cyan border border-white/10">
              <Sparkles className="w-4 h-4 text-brand-gold animate-spin" style={{ animationDuration: '6s' }} />
              <span>Sua Saúde Bucal em Primeiro Lugar</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-heading tracking-tight leading-tight">
              Está pronto para cuidar do <span className="text-gradient-cyan">seu sorriso?</span>
            </h2>

            <p className="text-slate-200 text-base sm:text-xl font-normal leading-relaxed">
              Agende sua avaliação e descubra como podemos transformar seu sorriso com segurança, tecnologia e um atendimento feito para você.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <a
                href="https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20OdontoVitta."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base rounded-2xl shadow-xl hover:shadow-emerald-500/30 hover:scale-105 transition-all flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-6 h-6 fill-white" />
                <span>Agendar Consulta pelo WhatsApp</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
