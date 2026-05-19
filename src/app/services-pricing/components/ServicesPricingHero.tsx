import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function ServicesPricingHero() {
  return (
    <section className="relative pt-40 pb-24 px-6 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_161134aa2-1771025636998.png"
          alt="Wedding photographer in action, dark venue, dramatic stage lighting, atmospheric event photography behind the scenes"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20" />
        
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <span className="section-label block mb-4">Services & Pricing</span>
          <h1 className="text-hero-xl font-display font-black text-foreground italic leading-none mb-6">
            Investment in <br />
            <span className="text-gradient-gold">Memories.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl font-light">
            Transparent pricing. No hidden fees. Every package is crafted to deliver cinematic imagery that lasts a lifetime.
          </p>
        </div>
      </div>
    </section>);

}