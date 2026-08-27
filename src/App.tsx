import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemAgitateSection } from './components/ProblemAgitateSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { SolutionWorkflow } from './components/SolutionWorkflow';
import { ThreeCoreMachines } from './components/ThreeCoreMachines';
import { ProductDemonstration } from './components/ProductDemonstration';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyNotChatGPT } from './components/WhyNotChatGPT';
import { ValueStack } from './components/ValueStack';
import { PricingOffer } from './components/PricingOffer';
import { GuaranteeSection } from './components/GuaranteeSection';
import { FaqSection } from './components/FaqSection';
import { FinalOffer } from './components/FinalOffer';
import { LicenseNotice } from './components/LicenseNotice';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  const handleCheckoutScroll = () => {
    const checkoutElem = document.getElementById('penawaran') || document.getElementById('checkout');
    if (checkoutElem) {
      checkoutElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col selection:bg-blue-900 selection:text-white">
      {/* Top Fixed Navbar */}
      <Navbar onCheckoutClick={handleCheckoutScroll} />

      {/* Main Content: 13-Section Strategic Conversion Framework */}
      <main className="flex-1">
        {/* SECTION 1 — HERO & HOOK */}
        <Hero onCheckoutClick={handleCheckoutScroll} />

        {/* SECTION 2 — PROBLEM & AGITATE */}
        <ProblemAgitateSection />

        {/* SECTION 3 — TRANSFORMATION (BEFORE VS AFTER) */}
        <BeforeAfterSection />

        {/* SECTION 4 — SOLUTION (THE 5-STEP AI-ASSISTED AUDIT WORKFLOW) */}
        <SolutionWorkflow />

        {/* SECTION 5 — THE 3 CORE MACHINES (SISTEM KERJA INTI) */}
        <ThreeCoreMachines />

        {/* SECTION 6 — INTERACTIVE DEMO / REAL WORKFLOW CASES */}
        <ProductDemonstration />

        {/* SECTION 7 — SOCIAL PROOF & REAL USE CONTEXT */}
        <TestimonialsSection onCheckoutClick={handleCheckoutScroll} />

        {/* SECTION 8 — CHATGPT OBJECTION HANDLING */}
        <WhyNotChatGPT />

        {/* SECTION 9 — VALUE STACK (4-LEVEL COMPONENT HIERARCHY) */}
        <ValueStack />

        {/* SECTION 10 — THE OFFER & PRICING BOX (Rp347.000) */}
        <PricingOffer onCheckoutClick={handleCheckoutScroll} />

        {/* SECTION 11 — RISK REVERSAL (GARANSI UANG KEMBALI) */}
        <GuaranteeSection />

        {/* SECTION 12 — TARGETED FAQ OBJECTION HANDLING */}
        <FaqSection />

        {/* SECTION 13 — FINAL CLOSING & CTA */}
        <FinalOffer />

        {/* AKAD LISENSI PERSONAL & PENGGUNAAN */}
        <LicenseNotice />
      </main>

      {/* Footer & Floating WhatsApp Support Widget */}
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
