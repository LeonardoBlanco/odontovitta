"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { UserCheck, Microchip, UserCheck2, Heart, CheckCircle2, Sparkles } from "lucide-react";

export const AboutSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const differentials = [
    {
      icon: UserCheck,
      title: "Atendimento Personalizado",
      desc: "Cada plano de tratamento é desenhado de forma única após diagnóstico digital minucioso.",
      color: "text-brand-primary bg-sky-50 border-sky-100",
    },
    {
      icon: Microchip,
      title: "Tecnologia Avançada",
      desc: "Escaneamento 3D iTero®, anestesia computadorizada sem dor e cirurgias guiadas.",
      color: "text-brand-cyan bg-cyan-50 border-cyan-100",
    },
    {
      icon: UserCheck2,
      title: "Profissionais Especializados",
      desc: "Equipe de doutores e mestres formados pelas principais universidades do país.",
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      icon: Heart,
      title: "Ambiente Acolhedor",
      desc: "Instalações climatizadas, aromaterapia relaxante e atendimento humanizado sem pressa.",
      color: "text-rose-500 bg-rose-50 border-rose-100",
    },
  ];

  return (
    <section 
      id="sobre" 
      ref={sectionRef} 
      className="py-20 lg:py-28 bg-gradient-to-b from-white via-slate-50/50 to-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: EDITORIAL IMAGE COMPOSITION */}
          <div 
            className={`lg:col-span-6 relative transition-all duration-1000 transform ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-8 border-white bg-slate-100">
              <Image
                src="/images/clinic-reception.png"
                alt="Recepção OdontoVitta Clínica Odontológica"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 via-transparent to-transparent" />
            </div>

            {/* Inset Secondary Image / Card */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 w-1/2 aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-white hidden sm:block">
              <Image
                src="/images/clinic-equipment.png"
                alt="Consultório odontológico de ponta"
                fill
                className="object-cover"
              />
            </div>

            {/* Experience Floating Badge */}
            <div className="absolute -top-6 -left-4 sm:-left-6 glass-card px-5 py-3 rounded-2xl shadow-lg border border-white/60 flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs sm:text-sm font-bold text-slate-800">
                Padrão de Excelência Internacional
              </span>
            </div>
          </div>

          {/* RIGHT: CONTENT & DIFFERENTIALS */}
          <div 
            className={`lg:col-span-6 space-y-6 transition-all duration-1000 delay-200 transform ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-100/80 text-brand-primary rounded-full text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Sobre a OdontoVitta
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-brand-dark tracking-tight leading-tight">
              Tecnologia para transformar seu sorriso.{" "}
              <span className="text-gradient-cyan">Humanidade para cuidar de você.</span>
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              A OdontoVitta nasceu da convicção de que um tratamento odontológico de alto padrão vai muito além da estética. Combinamos inovação digital, diagnósticos tridimensionais e um olhar atencioso às necessidades individuais de cada paciente.
            </p>

            <p className="text-slate-600 text-base leading-relaxed">
              Nosso espaço na Av. Paulista foi inteiramente projetado para oferecer uma experiência acolhedora, reduzindo o estresse e proporcionando máxima segurança em procedimentos clínicos e estéticos.
            </p>

            {/* DIFFERENTIAL CARDS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {differentials.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 bg-white rounded-2xl border border-slate-100 shadow-soft hover:shadow-md hover:border-slate-200 transition-all group"
                  >
                    <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mb-1">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
