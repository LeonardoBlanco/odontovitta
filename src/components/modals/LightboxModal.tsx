"use client";

import React from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface LightboxModalProps {
  images: { id: number; title: string; category: string; image: string }[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  images,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  if (currentIndex === null || !images[currentIndex]) return null;

  const currentItem = images[currentIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prev = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
    onNavigate(prev);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = currentIndex === images.length - 1 ? 0 : currentIndex + 1;
    onNavigate(next);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/90 backdrop-blur-xl animate-fadeIn"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div className="absolute top-4 left-6 right-6 flex items-center justify-between z-10 text-white">
        <div>
          <span className="text-xs uppercase tracking-wider text-brand-cyan font-semibold">{currentItem.category}</span>
          <h4 className="text-lg font-bold font-heading">{currentItem.title}</h4>
        </div>
        <button
          onClick={onClose}
          className="p-2.5 text-white/80 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="Fechar galeria"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Main Image Container */}
      <div 
        className="relative max-w-5xl max-h-[80vh] w-full h-[70vh] rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={currentItem.image}
          alt={currentItem.title}
          fill
          className="object-contain"
        />

        {/* Prev / Next buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/40 text-white rounded-full backdrop-blur-md transition-all hover:scale-110"
          aria-label="Anterior"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/40 text-white rounded-full backdrop-blur-md transition-all hover:scale-110"
          aria-label="Próximo"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Footer indicator */}
      <div className="absolute bottom-6 text-white/70 text-xs font-medium tracking-widest">
        {currentIndex + 1} DE {images.length}
      </div>
    </div>
  );
};
