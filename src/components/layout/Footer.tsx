"use client";

import React from "react";
import { Sparkles, ArrowUp, Instagram, Facebook, Linkedin, MessageCircle } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-12 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* BRAND */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-primary to-brand-cyan flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="block text-2xl font-bold font-heading tracking-tight text-white leading-none">
                  Odonto<span className="text-gradient-cyan">Vitta</span>
                </span>
                <span className="block text-[10px] font-medium uppercase tracking-widest text-slate-400 mt-0.5">
                  Clínica Odontológica
                </span>
              </div>
            </a>

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Odontologia estética e reabilitadora de alto padrão. Cuidando da sua saúde bucal com tecnologia 3D, precisão e acolhimento humano.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-slate-800 hover:bg-brand-primary text-slate-300 hover:text-white rounded-xl transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-slate-800 hover:bg-brand-primary text-slate-300 hover:text-white rounded-xl transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-slate-800 hover:bg-emerald-500 text-slate-300 hover:text-white rounded-xl transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 bg-slate-800 hover:bg-brand-primary text-slate-300 hover:text-white rounded-xl transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold font-heading uppercase tracking-wider text-slate-200">
              Links Rápidos
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#hero" className="hover:text-brand-cyan transition-colors">Início</a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-brand-cyan transition-colors">Sobre a Clínica</a>
              </li>
              <li>
                <a href="#tratamentos" className="hover:text-brand-cyan transition-colors">Tratamentos</a>
              </li>
              <li>
                <a href="#especialistas" className="hover:text-brand-cyan transition-colors">Especialistas</a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-brand-cyan transition-colors">Depoimentos</a>
              </li>
              <li>
                <a href="#contato" className="hover:text-brand-cyan transition-colors">Contato</a>
              </li>
            </ul>
          </div>

          {/* LEGAL & TECHNICAL */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold font-heading uppercase tracking-wider text-slate-200">
              Informações Legais
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              RT: Dra. Marina Almeida — CRO-SP 114.582<br />
              Clínica Licenciada sob o CNPJ 00.000.000/0001-00
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              As informações contidas neste site possuem caráter estritamente educativo e informativo, não substituindo a consulta odontológica presencial com avaliação diagnóstica.
            </p>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 OdontoVitta. Todos os direitos reservados.</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 p-2 px-3 bg-slate-800 hover:bg-brand-primary text-slate-300 hover:text-white rounded-xl transition-all"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};
