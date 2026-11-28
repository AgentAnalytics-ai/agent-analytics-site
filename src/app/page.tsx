'use client';

import React from 'react';
import Hero from '../components/home/Hero';
import { LeadForm } from '../components/home/LeadForm';
import { ProblemSection } from '../components/home/ProblemSection';
import { VisualShowcase } from '../components/home/VisualShowcase';
import HowWeWork from '../components/home/HowWeWork';
import { PricingSection } from '../components/home/PricingSection';
import { FounderTrust } from '../components/home/FounderTrust';
import { BuildCreditModal } from '../components/home/BuildCreditModal';
import { DocumentSnap } from '../components/layout/DocumentSnap';

/**
 * Expert studio spine (service-led, product-proven):
 * Hero → Problem → What we build → How we ship → Pricing → Founder → Lead
 * Build credit is a separate modal—not mixed into the lead form.
 * DocumentSnap: each panel docks under the nav and fills the frame (lg+).
 */
export default function Home() {
  return (
    <DocumentSnap>
      <Hero
        eyebrow="Edmond & Oklahoma City"
        beats={['We build it.', 'We keep it live.', 'Your brand stays yours.']}
        subtitle="Site, landings, and portals under your name—built to change with you."
        primaryCTA="Book a conversation"
        secondaryCTA="See builds"
      />

      <ProblemSection />

      {/* Single product proof — Offerings-aligned rooms (A mark lives in chrome) */}
      <VisualShowcase />

      <HowWeWork />
      <PricingSection />
      <FounderTrust />
      <LeadForm />
      <BuildCreditModal />
    </DocumentSnap>
  );
}
