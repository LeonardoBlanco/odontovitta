"use client";

import React, { useState } from "react";
import Image from "next/image";
import { GALLERY_IMAGES } from "@/data/siteData";
import { Sparkles, Maximize2, Camera } from "lucide-react";
import { LightboxModal } from "../modals/LightboxModal";

export const ClinicExperienceSection: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-100/90 text-brand-primary rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Infraestrutura de Ponta
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-brand-dark tracking-tight">
            Um espaço pensado <span className="text-gradient-cyan">para você.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Ambientes projetados para aliar o maior conforto térmico e acústico à mais rigorosa biossegurança cirúrgica.
          </p>
        </div>

        {/* MASONRY GALLERY GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className={`group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer aspect-[4/3] bg-slate-100 ${item.aspect}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

              {/* OVERLAY INFORMATION */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                <div>
                  <span className="text-xs uppercase tracking-widest text-brand-cyan font-semibold">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold font-heading">{item.title}</h3>
                </div>
                <div className="p-3 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition-colors group-hover:scale-110">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      <LightboxModal
        images={GALLERY_IMAGES}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </section>
  );
};
