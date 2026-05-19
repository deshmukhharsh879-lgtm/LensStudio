import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import PortfolioSection from '@/app/components/PortfolioSection';
import ServicesOverview from '@/app/components/ServicesOverview';
import StatsTestimonial from '@/app/components/StatsTestimonial';
import ProcessSection from '@/app/components/ProcessSection';
import ContactSection from '@/app/components/ContactSection';

export default function HomePage() {
  return (
    <main className="relative overflow-x-hidden bg-background">
      <Header />
      <HeroSection />
      <PortfolioSection />
      <ServicesOverview />
      <StatsTestimonial />
      <ProcessSection />
      <ContactSection />
      <Footer />
    </main>
  );
}