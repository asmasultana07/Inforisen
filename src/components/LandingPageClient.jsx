"use client";

import { useState } from "react";
import AdvantagesGrid from "./AdvantagesGrid";
import AffiliateBanner from "./AffiliateBanner";
import AuthModal from "./AuthModal";
import BenefitsAccordion from "./BenefitsAccordion";
import BlogSection from "./BlogSection";
import CountriesSection from "./CountriesSection";
import FaqSection from "./FaqSection";
import Footer from "./Footer";
import GlobalPlatform from "./GlobalPlatform";
import Hero from "./Hero";
import HowItWorks from "./HowItWorks";
import KeyFeatures from "./KeyFeatures";
import Navbar from "./Navbar";
import PaymentGateways from "./PaymentGateways";
import PaymentOrbit from "./PaymentOrbit";
import SmmServices from "./SmmServices";
import StorySection from "./StorySection";
import TestimonialsSlider from "./TestimonialsSlider";
import TrustBadges from "./TrustBadges";

export default function LandingPageClient() {
  const [modalState, setModalState] = useState(null);

  const openModal = (mode, context = "") => {
    setModalState({ mode, context });
  };

  return (
    <div className="min-h-screen bg-black text-[#F7F2F2]">
      <Navbar onOpenModal={openModal} />
      <main>
        <Hero onOpenModal={openModal} />
        <GlobalPlatform onOpenModal={openModal} />
        <SmmServices onOpenModal={openModal} />
        <HowItWorks onOpenModal={openModal} />
        <PaymentOrbit onOpenModal={openModal} />
        <KeyFeatures />
        <StorySection onOpenModal={openModal} />
        <AdvantagesGrid onOpenModal={openModal} />
        <BenefitsAccordion onOpenModal={openModal} />
        <AffiliateBanner onOpenModal={openModal} />
        <TrustBadges />
        <TestimonialsSlider />
        <CountriesSection />
        <FaqSection onOpenModal={openModal} />
        <BlogSection onOpenModal={openModal} />
        <PaymentGateways />
      </main>
      <Footer onOpenModal={openModal} />
      {modalState && (
        <AuthModal
          key={`${modalState.mode}-${modalState.context}`}
          modalState={modalState}
          onClose={() => setModalState(null)}
        />
      )}
    </div>
  );
}
