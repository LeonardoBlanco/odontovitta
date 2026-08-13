import React from "react";
import Image from "next/image";
import { SPECIALISTS } from "@/data/siteData";
import { Sparkles, Instagram, Linkedin } from "lucide-react";

export const SpecialistsSection: React.FC = () => {
  return (
    <section 
      id="especialistas" 
      className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-100/90 text-brand-primary rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Corpo Clínico Renomado
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-brand-dark tracking-tight">
            Conheça quem cuida do <span className="text-gradient-cyan">seu sorriso.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Doutores e mestres dedicados à excelência técnica, atualização contínua e atendimento com máxima empatia.
          </p>
        </div>

        {/* SPECIALISTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {SPECIALISTS.map((spec) => (
            <div
              key={spec.id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-soft hover:shadow-premium hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between"
            >
              {/* IMAGE FRAME */}
              <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden">
                <Image
                  src={spec.image}
                  alt={spec.name}
                  fill
                  className="object-cover object-top group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                {/* CRO BADGE */}
                <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[11px] font-bold text-slate-800 shadow-xs">
                  {spec.cro}
                </div>

                {/* SOCIAL LINKS OVERLAY */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-xs font-medium text-sky-200">OdontoVitta Specialist</span>
                  <div className="flex items-center gap-2">
                    {spec.instagram && (
                      <a
                        href={spec.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur transition-colors"
                        aria-label="Instagram"
                      >
                        <Instagram className="w-4 h-4" />
                      </a>
                    )}
                    {spec.linkedin && (
                      <a
                        href={spec.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur transition-colors"
                        aria-label="LinkedIn"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* CARD DETAILS */}
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold font-heading text-slate-900 group-hover:text-brand-primary transition-colors">
                    {spec.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-cyan mb-2">
                    {spec.role}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {spec.bio}
                  </p>
                </div>

                {/* SPECIALTY TAGS */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {spec.specialties.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 bg-sky-50 text-brand-primary text-[10px] font-medium rounded-md border border-sky-100"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
