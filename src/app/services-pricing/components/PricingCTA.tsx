import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

export default function PricingCTA() {
  return (
    <section className="py-20 px-6 border-t border-border relative overflow-hidden">
      <div className="absolute inset-0 grid-dot-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] blob-gold pointer-events-none" aria-hidden="true" />

      <div className="max-w-4xl mx-auto text-center relative z-10 space-y-8">
        <span className="section-label">Ready to Begin?</span>
        <h2 className="text-section-xl font-display font-black italic text-foreground leading-none">
          Your Date Is Waiting.
        </h2>
        <p className="text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
          Dates fill quickly — especially May through October. Reserve your session now and secure your spot in our 2026 calendar.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/booking" className="btn-primary">
            Book a Session
            <Icon name="ArrowRightIcon" size={16} />
          </Link>
          <Link href="/#contact" className="btn-outline">
            Send an Inquiry
            <Icon name="EnvelopeIcon" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}