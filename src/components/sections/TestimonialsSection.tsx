"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { TESTIMONIALS } from "@/data/siteData";
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles, CheckCircle2 } from "lucide-react";

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  useEffect(() => {
    if (!isAutoplay) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoplay]);

  const handlePrev = () => {
    setIsAutoplay(false);
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsAutoplay(false);
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section 
      id="depoimentos" 
      className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-100/90 text-brand-primary rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Opinião dos Pacientes
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-brand-dark tracking-tight">
            Quem passa pela OdontoVitta, <span className="text-gradient-cyan">recomenda.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Depoimentos espontâneos de quem transformou o sorriso e recuperou a qualidade de vida.
          </p>
        </div>

        {/* CAROUSEL CONTAINER */}
        <div className="max-w-4xl mx-auto relative">
          
          {/* MAIN TESTIMONIAL CARD */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-100 relative overflow-hidden transition-all">
            <Quote className="w-20 h-20 text-sky-100 absolute -top-4 -right-4 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              
              {/* RATING & TREATMENT */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="px-3 py-1 bg-sky-50 text-brand-primary text-xs font-semibold rounded-full border border-sky-100">
                  Tratamento: {TESTIMONIALS[currentIndex].treatment}
                </span>
              </div>

              {/* COMMENT */}
              <p className="text-slate-700 text-lg sm:text-xl italic leading-relaxed font-normal">
                "{TESTIMONIALS[currentIndex].comment}"
              </p>

              {/* PATIENT INFO */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-sky">
                    <Image
                      src={TESTIMONIALS[currentIndex].avatar}
                      alt={TESTIMONIALS[currentIndex].name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                      <span>{TESTIMONIALS[currentIndex].name}</span>
                      <span title="Paciente Verificado">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      </span>
                    </h4>
                    <span className="text-xs text-slate-400">Paciente Verificado Google Reviews</span>
                  </div>
                </div>

                {/* CONTROLS */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-3 bg-slate-100 hover:bg-brand-primary hover:text-white text-slate-700 rounded-full transition-all"
                    aria-label="Depoimento anterior"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-3 bg-slate-100 hover:bg-brand-primary hover:text-white text-slate-700 rounded-full transition-all"
                    aria-label="Próximo depoimento"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

              </div>

            </div>

          </div>

          {/* DOT INDICATORS */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setIsAutoplay(false);
                  setCurrentIndex(idx);
                }}
                className={`h-2.5 rounded-full transition-all ${
                  idx === currentIndex ? "w-8 bg-brand-primary" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
                aria-label={`Ir para depoimento ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
