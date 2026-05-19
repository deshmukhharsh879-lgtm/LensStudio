import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServicesPricingHero from '@/app/services-pricing/components/ServicesPricingHero';
import PricingCards from '@/app/services-pricing/components/PricingCards';
import AddOns from '@/app/services-pricing/components/AddOns';
import PricingFAQ from '@/app/services-pricing/components/PricingFAQ';
import PricingCTA from '@/app/services-pricing/components/PricingCTA';

export default function ServicesPricingPage() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      <Header />
      <ServicesPricingHero />
      <PricingCards />
      <AddOns />
      <PricingFAQ />
      <PricingCTA />
      <Footer />
    </main>
  );
}