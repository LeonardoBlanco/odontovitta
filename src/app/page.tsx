"use client";

import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { AboutSection } from "@/components/sections/AboutSection";
import { TreatmentsSection } from "@/components/sections/TreatmentsSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { SpecialistsSection } from "@/components/sections/SpecialistsSection";
import { ClinicExperienceSection } from "@/components/sections/ClinicExperienceSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ClinicStatsSection } from "@/components/sections/ClinicStatsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { TreatmentModal } from "@/components/modals/TreatmentModal";
import { Treatment } from "@/data/siteData";

export default function Home() {
  const [activeTreatmentDetail, setActiveTreatmentDetail] = useState<Treatment | null>(null);

  return (
    <main className="min-h-screen bg-white relative">
      {/* HEADER */}
      <Header />

      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. TRUST BAR */}
      <TrustBar />

      {/* 3. SOBRE A CLÍNICA */}
      <AboutSection />

      {/* 4. TRATAMENTOS */}
      <TreatmentsSection
        onSelectTreatment={(treatment) => setActiveTreatmentDetail(treatment)}
      />

      {/* 5. SEÇÃO ANTES E DEPOIS */}
      <BeforeAfterSection />

      {/* 6. ESPECIALISTAS */}
      <SpecialistsSection />

      {/* 7. EXPERIÊNCIA DA CLÍNICA */}
      <ClinicExperienceSection />

      {/* 8. DEPOIMENTOS */}
      <TestimonialsSection />

      {/* 9. NÚMEROS DA CLÍNICA */}
      <ClinicStatsSection />

      {/* 10. FAQ */}
      <FaqSection />

      {/* 11. CTA FINAL */}
      <CtaBanner />

      {/* 12. CONTATO */}
      <ContactSection />

      {/* 13. FOOTER */}
      <Footer />

      {/* MODAL DE DETALHES DO TRATAMENTO */}
      <TreatmentModal
        treatment={activeTreatmentDetail}
        onClose={() => setActiveTreatmentDetail(null)}
      />
    </main>
  );
}
