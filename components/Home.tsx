"use client";

import { useState } from "react";
import { LeadModal } from "./LeadModal";
import { Navigation } from "./Navigation";
import { NoiseTextureOverlay } from "./NoiseTextureOverlay";
import { Hero } from "./Hero";
import { PartnerLogos } from "./PartnerLogos";
import { ProblemSection } from "./ProblemSection";
import { SolutionSection } from "./SolutionSection";
import { ServicesSection } from "./ServicesSection";
import { WhyChooseUs } from "./WhyChooseUs";
import { SuccessStories } from "./SuccessStories";
import { Testimonials } from "./Testimonials";
import { FAQSection } from "./FAQSection";
import { CTASection } from "./CTASection";
import { Footer } from "./Footer";
import { useScrollReveal } from "../hooks/useScrollReveal";

export const Homepage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  useScrollReveal();

  return (
    <div className="bg-white text-slate-900 overflow-x-hidden relative">
      <NoiseTextureOverlay />
      <Navigation onOpenModal={() => setIsModalOpen(true)} />
      <Hero onOpenModal={() => setIsModalOpen(true)} />
      <PartnerLogos />
      <ProblemSection />
      <SolutionSection />
      <ServicesSection onOpenModal={() => setIsModalOpen(true)} />
      <WhyChooseUs />
      <SuccessStories />
      <Testimonials />
      <FAQSection />
      <CTASection onOpenModal={() => setIsModalOpen(true)} />
      <Footer />
      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
