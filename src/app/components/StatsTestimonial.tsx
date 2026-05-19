'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const stats = [
{ value: '340+', label: 'Weddings Captured' },
{ value: '1.2K+', label: 'Events Documented' },
{ value: '8 yrs', label: 'Studio Experience' },
{ value: '99%', label: 'Client Satisfaction' }];


export default function StatsTestimonial() {
  const [counted, setCounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !counted) {
          setCounted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, [counted]);

  return (
    <section ref={sectionRef} className="py-24 px-6 border-y border-border relative overflow-hidden">
      {/* Gold blob */}
      <div className="absolute right-0 top-0 w-96 h-96 blob-gold pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 border border-border mb-16">
          {stats?.map((stat, i) =>
          <div
            key={stat?.label}
            className={`p-10 flex flex-col gap-3 ${i < 3 ? 'border-r border-border' : ''} hover:bg-white/[0.02] transition-colors duration-300`}>
            
              <span className="section-label">{stat?.label}</span>
              <p className={`text-4xl md:text-5xl font-display font-black text-foreground tracking-tight transition-all duration-700 ${counted ? 'opacity-100' : 'opacity-0'}`}>
                {stat?.value}
              </p>
            </div>
          )}
        </div>

        {/* Testimonial */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <Icon name="ChatBubbleBottomCenterTextIcon" size={56} className="text-primary opacity-20" />
            <blockquote className="text-section-xl font-display font-light italic text-foreground leading-tight">
              "Working with LensStudio was the best decision we made for our wedding. Every image feels like a still from a film."
            </blockquote>
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-sm overflow-hidden border border-border">
                <AppImage
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1260e6ec5-1772865804354.png"
                  alt="Portrait of Sophia Martinez, wedding client, warm confident smile"
                  width={64}
                  height={64}
                  className="w-full h-full object-cover grayscale" />
                
              </div>
              <div>
                <p className="font-semibold text-foreground text-lg">Sophia Martinez</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">Married Oct 2025 · Napa Valley</p>
              </div>
            </div>
            <Link href="/booking" className="btn-primary inline-flex">
              Book Your Session
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
          </div>

          {/* Image collage */}
          <div className="relative h-[480px] hidden lg:block">
            <div className="absolute top-0 right-0 w-64 h-80 overflow-hidden rounded-sm border border-border">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1c2136323-1766943795410.png"
                alt="Groom portrait with dramatic side lighting, cinematic wedding photography"
                fill
                sizes="256px"
                className="object-cover" />
              
            </div>
            <div className="absolute bottom-0 left-0 w-72 h-72 overflow-hidden rounded-sm border border-border">
              <AppImage
                src="https://images.unsplash.com/photo-1632689998744-8608215796f5"
                alt="Bride and groom walking through golden hour light, backlit silhouette wedding photography"
                fill
                sizes="288px"
                className="object-cover" />
              
            </div>
            <div className="absolute bottom-20 right-8 glass-dark p-4 rounded-xl z-10">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5]?.map((s) =>
                <Icon key={s} name="StarIcon" size={14} className="text-primary" variant="solid" />
                )}
              </div>
              <p className="text-xs text-muted-foreground mt-1">4.9 / 5.0 average</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}