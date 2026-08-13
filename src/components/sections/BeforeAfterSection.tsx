"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { Sparkles, MoveHorizontal, AlertCircle } from "lucide-react";

interface BeforeAfterSectionProps {
  beforeImage?: string;
  afterImage?: string;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  beforeImage = "/images/before-teeth.png",
  afterImage = "/images/before-after.png",
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 2) percentage = 2;
    if (percentage > 98) percentage = 98;
    setSliderPosition(percentage);
  }, []);

  // Global Listeners for smooth dragging
  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    };

    const handleGlobalMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
      }
    };

    const handleGlobalTouchMove = (e: TouchEvent) => {
      if (!isDragging || !e.touches[0]) return;
      updatePosition(e.touches[0].clientX);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleGlobalMouseMove);
      window.addEventListener("mouseup", handleGlobalMouseUp);
      window.addEventListener("touchmove", handleGlobalTouchMove);
      window.addEventListener("touchend", handleGlobalMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleGlobalMouseMove);
      window.removeEventListener("mouseup", handleGlobalMouseUp);
      window.removeEventListener("touchmove", handleGlobalTouchMove);
      window.removeEventListener("touchend", handleGlobalMouseUp);
    };
  }, [isDragging, updatePosition]);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    if (e.touches[0]) {
      updatePosition(e.touches[0].clientX);
    }
  };

  const handleRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section 
      id="antes-depois" 
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-100/90 text-brand-primary rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Transformações Reais
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-brand-dark tracking-tight">
            Resultados que <span className="text-gradient-cyan">falam por si.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Arraste o divisor central para visualizar a transformação completa de estética e harmonização do sorriso.
          </p>
        </div>

        {/* COMPARISON SLIDER CONTAINER */}
        <div className="max-w-4xl mx-auto">
          <div 
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            className="relative h-[260px] sm:h-[420px] lg:h-[500px] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white select-none cursor-ew-resize touch-none"
          >
            {/* AFTER IMAGE (REAL PHOTO 2 - DEPOIS) */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src={afterImage}
                alt="Sorriso perfeito transformado - Depois"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 px-3 py-1.5 sm:px-4 sm:py-2 bg-brand-dark/85 backdrop-blur-md text-white rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest border border-white/20 shadow-md pointer-events-none">
                Depois ✨
              </div>
            </div>

            {/* BEFORE IMAGE (REAL PHOTO 1 - ANTES - CLIPPED OVERLAY WITHOUT FILTERS) */}
            <div 
              className="absolute inset-0 w-full h-full"
              style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
              <Image
                src={beforeImage}
                alt="Sorriso antes do procedimento - Antes"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 px-3 py-1.5 sm:px-4 sm:py-2 bg-slate-900/85 backdrop-blur-md text-white rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest border border-white/20 shadow-md pointer-events-none">
                Antes ⚡
              </div>
            </div>

            {/* DRAGGABLE DIVIDER LINE */}
            <div 
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(255,255,255,0.9)] z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-brand-primary shadow-2xl border-2 border-brand-primary flex items-center justify-center hover:scale-110 active:scale-95 transition-transform cursor-grab active:cursor-grabbing">
                <MoveHorizontal className="w-5 h-5 sm:w-6 sm:h-6 text-brand-primary" />
              </div>
            </div>

            {/* INVISIBLE RANGE INPUT FOR ACCESSIBILITY AND SMOOTH DRAGGING */}
            <input
              type="range"
              min="2"
              max="98"
              value={sliderPosition}
              onChange={handleRangeChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
              aria-label="Controle deslizante de Antes e Depois"
            />
          </div>

          {/* DISCLAIMER FOOTER */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-600 bg-slate-50 border border-slate-200/80 py-2.5 px-4 rounded-xl max-w-md mx-auto">
            <AlertCircle className="w-4 h-4 text-slate-600 shrink-0" />
            <span>*Imagens ilustrativas demonstrativas de casos reais de reabilitação.</span>
          </div>

        </div>

      </div>
    </section>
  );
};
