"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Sparkles, Navigation } from "lucide-react";
import confetti from "canvas-confetti";

export const ContactSection: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 11) val = val.slice(0, 11);
    if (val.length > 6) {
      val = `(${val.slice(0, 2)}) ${val.slice(2, 7)}-${val.slice(7)}`;
    } else if (val.length > 2) {
      val = `(${val.slice(0, 2)}) ${val.slice(2)}`;
    }
    setPhone(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
      });
    }, 1000);
  };

  return (
    <section id="contato" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-100/90 text-brand-primary rounded-full text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Fale Conosco
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading text-brand-dark tracking-tight">
            Estamos prontos para <span className="text-gradient-cyan">receber você.</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Localização privilegiada na Avenida Paulista, com fácil acesso e estacionamento com valet no local.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: CLINIC CONTACT INFO & STYLIZED MAP */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* INFO CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* ADDRESS */}
              <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-soft flex items-start gap-4">
                <div className="p-3 bg-sky-50 text-brand-primary rounded-xl shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Endereço</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Av. Paulista, 1000 — Bela Vista<br />
                    São Paulo - SP, 01310-100
                  </p>
                </div>
              </div>

              {/* TELEPHONE */}
              <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-soft flex items-start gap-4">
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Telefone / WhatsApp</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    (11) 99999-9999<br />
                    (11) 3288-0000
                  </p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-soft flex items-start gap-4">
                <div className="p-3 bg-cyan-50 text-brand-cyan rounded-xl shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900 text-sm">E-mail Oficial</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed break-words">
                    contato@odontovitta.com.br<br />
                    atendimento@odontovitta.com.br
                  </p>
                </div>
              </div>

              {/* HOURS */}
              <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-soft flex items-start gap-4">
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Horário de Funcionamento</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    Seg. a Sexta: 08:00 às 19:00<br />
                    Sábado: 08:00 às 13:00
                  </p>
                </div>
              </div>

            </div>

            {/* STYLIZED MAP COMPONENT */}
            <div className="relative h-64 w-full rounded-3xl overflow-hidden shadow-lg border-4 border-white bg-slate-800">
              {/* Map Canvas Visual Mockup */}
              <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-20 bg-slate-900" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-6 bg-slate-900/60 backdrop-blur-xs">
                <div className="w-12 h-12 rounded-full bg-brand-primary text-white flex items-center justify-center mb-3 shadow-glow animate-bounce">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold font-heading">OdontoVitta Av. Paulista</h4>
                <p className="text-xs text-slate-300 max-w-xs mt-1">
                  Av. Paulista, 1000 — Próximo ao Metrô Trianon-MASP
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 px-4 py-2 bg-white text-brand-dark hover:bg-slate-100 text-xs font-semibold rounded-xl shadow transition-all flex items-center gap-1.5"
                >
                  <Navigation className="w-3.5 h-3.5 text-brand-primary" />
                  <span>Abrir no Google Maps</span>
                </a>
              </div>
            </div>

          </div>

          {/* RIGHT: CONTACT FORM */}
          <div className="lg:col-span-6 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xl">
            <h3 className="text-2xl font-bold font-heading text-brand-dark mb-2">Envie uma Mensagem</h3>
            <p className="text-slate-600 text-sm mb-6">
              Preencha os campos abaixo e retornaremos em poucos minutos.
            </p>

            {isSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">Mensagem Enviada!</h4>
                <p className="text-slate-600 text-sm max-w-sm mx-auto">
                  Obrigado, <strong className="text-slate-800">{name}</strong>! Recebemos sua mensagem com sucesso. Entraremos em contato muito em breve.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="mt-4 px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold rounded-xl transition-colors"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Seu nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary focus:bg-white text-slate-800 text-sm outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                      WhatsApp / Telefone
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      value={phone}
                      onChange={handlePhoneChange}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary focus:bg-white text-slate-800 text-sm outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                      E-mail
                    </label>
                    <input
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary focus:bg-white text-slate-800 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1">
                    Sua Mensagem
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Como podemos te ajudar?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-primary focus:bg-white text-slate-800 text-sm outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-brand-primary to-brand-cyan hover:from-brand-dark hover:to-brand-primary text-white font-semibold text-base rounded-xl shadow-lg hover:shadow-cyan/25 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Enviando...</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Enviar mensagem</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
