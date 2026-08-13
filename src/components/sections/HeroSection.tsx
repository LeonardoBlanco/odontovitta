"use client";

import React from "react";
import Image from "next/image";
import { Star, Shield, Award, Sparkles, MessageCircle, ArrowRight, ArrowDown } from "lucide-react";

export const HeroSection: React.FC = () => {
  const whatsappUrl = "https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20OdontoVitta.";

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] lg:min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden bg-hero-pattern"
    >
      {/* Background Decorative Radial Gradient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-sky/10 rounded-full blur-3xl pointer-events-none -z-10 animate-pulseGlow" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN - TEXT CONTENT */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-sky-50/90 border border-sky-200/60 rounded-full shadow-xs">
              <Sparkles className="w-4 h-4 text-brand-primary animate-spin" style={{ animationDuration: '8s' }} />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-brand-dark">
                Odontologia de Alto Padrão em São Paulo
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-heading text-brand-dark tracking-tight leading-[1.15]">
              Seu sorriso merece um{" "}
              <span className="text-gradient-primary relative inline-block">
                cuidado extraordinário.
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-brand-cyan/40 -z-10"
                  viewBox="0 0 100 20"
                  preserveAspectRatio="none"
                >
                  <path d="M0 15 Q 50 0 100 15" stroke="currentColor" strokeWidth="6" fill="none" />
                </svg>
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-slate-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Odontologia moderna, tecnologia avançada e atendimento humanizado para transformar seu sorriso e cuidar da sua saúde.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-base rounded-2xl shadow-xl hover:shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Agendar pelo WhatsApp</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#tratamentos"
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-base rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all text-center"
              >
                Conhecer tratamentos
              </a>
            </div>

            {/* Quick Metrics Line */}
            <div className="pt-6 border-t border-slate-200/60 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-10 text-xs sm:text-sm text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-emerald-100 text-emerald-600 rounded-lg">
                  <Shield className="w-4 h-4" />
                </div>
                <span>Biossegurança Nível Hospitalar</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-sky-100 text-brand-primary rounded-lg">
                  <Award className="w-4 h-4" />
                </div>
                <span>Scanner 3D Intraoral</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - HERO IMAGE WITH FLOATING BADGES */}
          <div className="lg:col-span-5 relative flex justify-center">
            
            {/* Main Image Frame */}
            <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-premium border-4 border-white bg-slate-100 group">
              <Image
                src="/images/hero-dentist.png"
                alt="OdontoVitta Clínica Odontológica Atendimento Premium"
                fill
                priority
                className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent" />
            </div>

            {/* FLOATING BADGE 1 - RATING */}
            <div className="absolute top-2 left-2 sm:top-6 sm:-left-8 glass-card p-2.5 sm:p-4 rounded-2xl shadow-lg flex items-center gap-2.5 sm:gap-3 animate-float max-sm:scale-90 max-sm:origin-top-left">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-amber-400/20 text-amber-500 flex items-center justify-center shrink-0">
                <Star className="w-4 h-4 sm:w-6 sm:h-6 fill-amber-400 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-1 font-bold text-slate-900 text-xs sm:text-base">
                  <span>4.9/5</span>
                  <div className="flex text-amber-400 text-[10px] sm:text-xs">★★★★★</div>
                </div>
                <p className="text-[10px] sm:text-[11px] text-slate-600 font-medium whitespace-nowrap">Avaliação dos pacientes</p>
              </div>
            </div>

            {/* FLOATING BADGE 2 - EXPERIENCE */}
            <div className="absolute top-1/2 right-2 sm:-right-8 -translate-y-1/2 glass-card p-2.5 sm:p-4 rounded-2xl shadow-lg flex items-center gap-2.5 sm:gap-3 animate-floatSlow max-sm:scale-90 max-sm:origin-right">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-sky-500/20 text-brand-primary flex items-center justify-center shrink-0">
                <Award className="w-4 h-4 sm:w-6 sm:h-6 text-brand-primary" />
              </div>
              <div>
                <span className="block font-bold text-slate-900 text-xs sm:text-base">10+ Anos</span>
                <p className="text-[10px] sm:text-[11px] text-slate-600 font-medium whitespace-nowrap">De experiência clínica</p>
              </div>
            </div>

            {/* FLOATING BADGE 3 - SMILES */}
            <div className="absolute -bottom-4 left-4 sm:-bottom-6 sm:left-12 glass-card p-2.5 sm:p-4 rounded-2xl shadow-lg flex items-center gap-2.5 sm:gap-3 animate-float max-sm:scale-90 max-sm:origin-bottom-left" style={{ animationDelay: '1.5s' }}>
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/20 text-emerald-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 sm:w-6 sm:h-6 text-emerald-600" />
              </div>
              <div>
                <span className="block font-bold text-slate-900 text-xs sm:text-base">+5.000</span>
                <p className="text-[10px] sm:text-[11px] text-slate-600 font-medium whitespace-nowrap">Sorrisos transformados</p>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Down Arrow indicator */}
      <a 
        href="#trust-bar" 
        className="absolute bottom-4 left-1/2 -translate-x-1/2 p-2 text-slate-400 hover:text-brand-primary transition-colors animate-bounce"
        aria-label="Rolar para baixo"
      >
        <ArrowDown className="w-5 h-5" />
      </a>
    </section>
  );
};
