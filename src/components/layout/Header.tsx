"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, Menu, X, PhoneCall, MessageCircle } from "lucide-react";

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", href: "#hero" },
    { name: "Sobre", href: "#sobre" },
    { name: "Tratamentos", href: "#tratamentos" },
    { name: "Antes & Depois", href: "#antes-depois" },
    { name: "Especialistas", href: "#especialistas" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "FAQ", href: "#faq" },
  ];

  const whatsappUrl = "https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20consulta%20na%20OdontoVitta.";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "py-3 glass-header shadow-soft border-b border-slate-200/50"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* LOGO */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-dark via-brand-primary to-brand-cyan flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white animate-pulseGlow" />
            </div>
            <div>
              <span className="block text-2xl font-bold font-heading tracking-tight text-brand-dark leading-none">
                Odonto<span className="text-gradient-cyan">Vitta</span>
              </span>
              <span className="block text-[10px] font-medium uppercase tracking-widest text-slate-600 mt-0.5">
                Clínica Odontológica
              </span>
            </div>
          </a>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs xl:text-sm font-medium text-slate-700 hover:text-brand-primary transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-primary hover:after:w-full after:transition-all whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA BUTTON */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <a
              href="tel:11999999999"
              className="p-2.5 text-slate-600 hover:text-brand-primary hover:bg-sky-50 rounded-xl transition-colors"
              title="Ligar para clínica"
            >
              <PhoneCall className="w-5 h-5" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 xl:px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-medium text-xs xl:text-sm rounded-xl shadow-md hover:shadow-emerald-500/25 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Agendar no WhatsApp</span>
            </a>
          </div>

          {/* MOBILE & TABLET TOGGLE */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-2 bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 sm:hidden"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Agendar</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-header border-b border-slate-200/80 animate-fadeIn px-6 py-6 space-y-4">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-800 hover:text-brand-primary transition-colors py-2 border-b border-slate-100"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-2 flex flex-col gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl text-center shadow-md flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Agendar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
