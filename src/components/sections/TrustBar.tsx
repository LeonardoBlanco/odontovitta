"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, Users, Award, Cpu, ShieldCheck } from "lucide-react";

export const TrustBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Animated Counter Values
  const [patientsCount, setPatientsCount] = useState(0);
  const [expCount, setExpCount] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let pStart = 0;
    const pEnd = 5000;
    const pDuration = 2000;
    const pIncrement = pEnd / (pDuration / 16);

    const timerP = setInterval(() => {
      pStart += pIncrement;
      if (pStart >= pEnd) {
        setPatientsCount(pEnd);
        clearInterval(timerP);
      } else {
        setPatientsCount(Math.floor(pStart));
      }
    }, 16);

    let eStart = 0;
    const eEnd = 10;
    const eDuration = 1500;
    const eIncrement = eEnd / (eDuration / 16);

    const timerE = setInterval(() => {
      eStart += eIncrement;
      if (eStart >= eEnd) {
        setExpCount(eEnd);
        clearInterval(timerE);
      } else {
        setExpCount(Math.floor(eStart));
      }
    }, 16);

    return () => {
      clearInterval(timerP);
      clearInterval(timerE);
    };
  }, [isVisible]);

  return (
    <section 
      id="trust-bar" 
      ref={sectionRef} 
      className="py-10 bg-slate-900 text-white relative overflow-hidden border-y border-slate-800"
    >
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-navy to-brand-dark opacity-90" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-800 text-center">
          
          {/* STAT 1: RATING */}
          <div className="pt-4 md:pt-0 flex flex-col items-center justify-center space-y-1">
            <div className="flex items-center gap-1 text-amber-400 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
              4.9 / 5.0
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Pelos nossos pacientes no Google
            </p>
          </div>

          {/* STAT 2: PATIENTS */}
          <div className="pt-4 md:pt-0 md:pl-6 flex flex-col items-center justify-center space-y-1">
            <div className="p-2 bg-brand-primary/20 text-brand-sky rounded-xl mb-1">
              <Users className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
              +{patientsCount.toLocaleString()}
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Pacientes atendidos e satisfeitos
            </p>
          </div>

          {/* STAT 3: YEARS EXP */}
          <div className="pt-4 md:pt-0 md:pl-6 flex flex-col items-center justify-center space-y-1">
            <div className="p-2 bg-brand-cyan/20 text-brand-cyan rounded-xl mb-1">
              <Award className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
              +{expCount} Anos
            </div>
            <p className="text-xs text-slate-400 font-medium">
              De experiência e constante inovação
            </p>
          </div>

          {/* STAT 4: TECH */}
          <div className="pt-4 md:pt-0 md:pl-6 flex flex-col items-center justify-center space-y-1">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl mb-1">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-white tracking-tight">
              100% 3D
            </div>
            <p className="text-xs text-slate-400 font-medium">
              Tecnologia digital de última geração
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
