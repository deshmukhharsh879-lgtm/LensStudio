'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const steps = [
{
  number: '01',
  title: 'Reach Out & Consult',
  description: 'Tell us about your date, vision, and venue. We schedule a free 30-minute call to understand your story and ensure we\'re the right fit.',
  icon: 'ChatBubbleLeftRightIcon'
},
{
  number: '02',
  title: 'Reserve Your Date',
  description: 'Secure your booking with a signed contract and 25% retainer. Your date is exclusively held — no double bookings, ever.',
  icon: 'CalendarDaysIcon'
},
{
  number: '03',
  title: 'Relive Every Moment',
  description: 'Within 6 weeks, your fully edited gallery arrives. Print-ready files, online delivery, and a curated highlight reel.',
  icon: 'PhotoIcon'
}];


export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const steps = entry.target.querySelectorAll<HTMLElement>('.step-card');
            steps.forEach((step, i) => {
              setTimeout(() => {
                step.style.opacity = '1';
                step.style.transform = 'translateY(0)';
              }, i * 180);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-80 h-80 blob-warm pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Steps */}
          <div>
            <span className="section-label block mb-3">How It Works</span>
            <h2 className="text-section-xl font-display font-black text-foreground italic leading-none mb-12">
              Simple Process.
            </h2>

            <div className="space-y-0">
              {steps.map((step, i) =>
              <div
                key={step.number}
                className="step-card flex gap-6 pb-10 relative"
                style={{
                  opacity: 1,
                  transform: 'translateY(0)',
                  transition: `all 0.7s cubic-bezier(0.23,1,0.32,1) ${i * 120}ms`
                }}>
                
                  {/* Connector line */}
                  {i < steps.length - 1 &&
                <div className="absolute left-[19px] top-10 w-px h-full bg-gradient-to-b from-primary/40 to-transparent" />
                }

                  {/* Step indicator */}
                  <div className="shrink-0 w-10 h-10 rounded-sm border border-primary/30 flex items-center justify-center" style={{ background: 'rgba(200,150,90,0.08)' }}>
                    <Icon name={step.icon as 'PhotoIcon'} size={18} className="text-primary" />
                  </div>

                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-xs font-black text-primary/40 uppercase tracking-widest">{step.number}</span>
                      <h3 className="font-display text-xl font-semibold italic text-foreground">{step.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              )}
            </div>

            <Link href="/booking" className="btn-primary mt-4 inline-flex">
              Start the Process
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
          </div>

          {/* Right: Stacked images */}
          <div className="relative h-[540px] hidden lg:flex items-center justify-center">
            <div className="absolute top-0 right-0 w-72 h-96 overflow-hidden rounded-sm border border-border card-3d">
              <AppImage
                src="https://images.unsplash.com/photo-1707194226618-b43b31c9cded"
                alt="Photographer capturing wedding ceremony with dramatic backlight, professional wedding photography in action"
                fill
                sizes="288px"
                className="object-cover" />
              
            </div>
            <div className="absolute bottom-0 left-0 w-64 h-80 overflow-hidden rounded-sm border border-border card-3d">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_1467a7bb9-1776470538904.png"
                alt="Wedding album and printed photos laid on a dark wooden surface, cinematic product photography"
                fill
                sizes="256px"
                className="object-cover" />
              
            </div>
            {/* Floating stat */}
            <div className="absolute bottom-16 right-4 glass-dark p-4 rounded-xl z-10">
              <p className="text-xs font-black uppercase tracking-widest text-primary">Delivery</p>
              <p className="text-2xl font-display font-black text-foreground mt-1">6 Weeks</p>
              <p className="text-xs text-muted-foreground">Average turnaround</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}