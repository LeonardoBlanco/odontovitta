import React, { useRef, useState, useEffect } from "react";

export const ClinicStatsSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const stats = [
    { value: "10+", label: "Anos de experiência clínica", sub: "Atuação ininterrupta na Av. Paulista" },
    { value: "5.000+", label: "Pacientes atendidos", sub: "Sorrisos alinhados e reabilitados" },
    { value: "12", label: "Especialidades cobertas", sub: "Equipe completa no mesmo local" },
    { value: "4.9/5", label: "Avaliação média", sub: "Superando expectativas no Google" },
  ];

  return (
    <section 
      ref={sectionRef} 
      className="py-20 bg-gradient-to-r from-brand-dark via-brand-navy to-brand-dark text-white relative overflow-hidden"
    >
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`p-4 sm:p-6 rounded-2xl sm:rounded-3xl glass-dark border border-white/10 text-center space-y-1.5 sm:space-y-2 transition-all duration-700 transform ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-gradient-cyan tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-base font-bold text-white font-heading">
                {stat.label}
              </div>
              <p className="text-[10px] sm:text-xs text-slate-400">
                {stat.sub}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
