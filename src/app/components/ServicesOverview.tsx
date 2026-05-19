'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const services = [
{
  id: 'wedding',
  label: 'Wedding',
  title: 'Wedding Photography',
  description: 'Full-day cinematic coverage from getting ready through reception. We document every emotion, every detail, every stolen glance — with dramatic precision.',
  startingPrice: '$3,200',
  features: ['8–12 hours coverage', 'Two photographers', '600+ edited images', 'Online gallery'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_19d76b3b9-1778520827398.png",
  imageAlt: 'Wedding ceremony in a dimly lit chapel with dramatic candlelight, deep shadows, moody cinematic atmosphere',
  icon: 'HeartIcon'
},
{
  id: 'events',
  label: 'Events',
  title: 'Event Photography',
  description: 'Corporate galas, product launches, charity events. Documenting the energy and atmosphere of your event with editorial-quality imagery.',
  startingPrice: '$1,800',
  features: ['4–8 hours coverage', 'Same-day preview', '300+ edited images', 'Commercial license'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1125d6e22-1776260867032.png",
  imageAlt: 'Corporate event in a dramatic dark venue with stage lighting, editorial event photography',
  icon: 'BuildingOfficeIcon'
},
{
  id: 'portraits',
  label: 'Portraits',
  title: 'Portrait Sessions',
  description: 'Personal branding, editorial, engagement. Studio or location. Dramatic lighting setups that reveal character and create unforgettable images.',
  startingPrice: '$650',
  features: ['2–3 hour session', '1 location', '80+ edited images', 'Print-ready files'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_13485b42b-1772997940897.png",
  imageAlt: 'Dramatic studio portrait with strong directional lighting, deep shadow on one side, cinematic portrait photography',
  icon: 'UserIcon'
}];


export default function ServicesOverview() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
          }
        });
      },
      { threshold: 0.15 }
    );

    const cards = cardsRef.current?.querySelectorAll('.service-reveal');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6 relative bg-secondary/30">
      <div className="absolute inset-0 grid-dot-pattern opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-border pb-8">
          <div>
            <span className="section-label block mb-3">What We Offer</span>
            <h2 className="text-section-xl font-display font-black text-foreground italic leading-none">
              Services.
            </h2>
          </div>
          <Link
            href="/services-pricing"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary border-b border-primary/40 hover:border-primary pb-1 transition-all duration-200">
            
            Full Pricing Details
            <Icon name="ArrowUpRightIcon" size={14} />
          </Link>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((svc, i) =>
          <div
            key={svc.id}
            className="service-reveal service-card group"
            style={{
              opacity: 1,
              transform: 'translateY(0)',
              transition: `all 0.7s cubic-bezier(0.23,1,0.32,1) ${i * 120}ms`
            }}>
            
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <AppImage
                src={svc.image}
                alt={svc.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="section-label text-xs px-3 py-1 glass-dark rounded-full">{svc.label}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-semibold italic text-foreground leading-tight">{svc.title}</h3>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(200,150,90,0.12)' }}>
                    <Icon name={svc.icon as 'HeartIcon'} size={18} className="text-primary" />
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">{svc.description}</p>

                <ul className="space-y-2">
                  {svc.features.map((f) =>
                <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Icon name="CheckIcon" size={12} className="text-primary shrink-0" />
                      {f}
                    </li>
                )}
                </ul>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-widest">Starting at</p>
                    <p className="text-2xl font-display font-black text-foreground">{svc.startingPrice}</p>
                  </div>
                  <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors duration-200">
                  
                    Book Now
                    <Icon name="ArrowRightIcon" size={12} />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}