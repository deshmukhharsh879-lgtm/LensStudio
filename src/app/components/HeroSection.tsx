'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!parallaxRef.current) return;
      const scrollY = window.scrollY;
      parallaxRef.current.style.transform = `translateY(${scrollY * 0.35}px)`;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY, currentTarget } = e;
      const target = currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      const mx = (clientX - rect.left) / rect.width - 0.5;
      const my = (clientY - rect.top) / rect.height - 0.5;
      const glowEl = heroRef.current.querySelector('.cursor-glow') as HTMLElement;
      if (glowEl) {
        glowEl.style.left = `${clientX - rect.left}px`;
        glowEl.style.top = `${clientY - rect.top}px`;
      }
      const floatEls = heroRef.current.querySelectorAll<HTMLElement>('.hero-float');
      floatEls.forEach((el, i) => {
        const factor = (i + 1) * 6;
        el.style.transform = `translate(${mx * factor}px, ${my * factor}px)`;
      });
    };
    const el = heroRef.current;
    el?.addEventListener('mousemove', handleMouseMove);
    return () => el?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ minHeight: '100vh' }}>
      
      {/* Cursor glow */}
      <div
        className="cursor-glow pointer-events-none absolute w-80 h-80 rounded-full blob-gold transition-all duration-300 -translate-x-1/2 -translate-y-1/2 z-10"
        style={{ left: '50%', top: '50%' }} />
      

      {/* Background image with parallax */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div ref={parallaxRef} className="absolute inset-0 scale-110">
          <AppImage
            src="https://img.rocket.new/generatedImages/rocket_gen_img_1f93504ac-1772160813458.png"
            alt="Dramatic wedding ceremony in a dimly lit cathedral, golden candlelight casting warm shadows on the couple, deep shadows framing the scene"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center" />
          
        </div>
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        <div className="noise-overlay absolute inset-0" />
      </div>

      {/* Scanning line */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <div className="scan-line-overlay animate-scan-line w-full h-40 absolute top-0 left-0 opacity-60" />
      </div>

      {/* Grid dot pattern */}
      <div className="absolute inset-0 z-5 grid-dot-pattern opacity-40 pointer-events-none" />

      {/* Ghost text background */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-5 overflow-hidden select-none"
        aria-hidden="true">
        
        <span
          className="font-display font-black uppercase text-foreground whitespace-nowrap"
          style={{ fontSize: 'clamp(6rem, 20vw, 22rem)', opacity: 0.025, letterSpacing: '-0.06em', lineHeight: 1 }}>
          
          LENS
        </span>
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pt-32 pb-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Text */}
        <div className="space-y-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass-dark rounded-full">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-gold" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Now Booking 2026 Weddings</span>
            </div>

            <h1 className="text-hero-xl font-display font-black text-foreground leading-none">
              Moments <br />
              <span className="italic font-light text-gradient-gold">Immortalized.</span>
            </h1>

            <p className="max-w-md text-base text-muted-foreground leading-relaxed font-light">
              LensStudio crafts cinematic imagery for weddings, events, and portraits. Every frame is a deliberate act of storytelling — dark, dramatic, unforgettable.
            </p>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-10">
            <div>
              <p className="text-3xl font-display font-black text-foreground tracking-tight">340+</p>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-1">Weddings Shot</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="text-3xl font-display font-black text-foreground tracking-tight">8 yrs</p>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-1">Experience</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="text-3xl font-display font-black text-foreground tracking-tight">4.9★</p>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mt-1">Avg Rating</p>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link href="/booking" className="btn-primary">
              Book Your Date
              <Icon name="ArrowRightIcon" size={16} />
            </Link>
            <a href="#portfolio" className="btn-outline">
              View Portfolio
              <Icon name="PhotoIcon" size={16} />
            </a>
          </div>
        </div>

        {/* Right: Cinematic image card */}
        <div className="relative hidden lg:block hero-float">
          {/* Corner bracket decorators */}
          <div className="relative corner-bracket">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_1f93504ac-1772160813458.png"
              alt="Bride in dramatic silhouette against golden backlight, deep shadows, cinematic low-key wedding portrait"
              width={580}
              height={720}
              priority
              className="w-full rounded-sm object-cover"
              style={{ height: '520px', filter: 'contrast(1.1) brightness(0.8)' }} />
            
            {/* Scanning overlay on card */}
            <div className="absolute inset-0 rounded-sm overflow-hidden pointer-events-none">
              <div className="scan-line-overlay animate-scan-line w-full h-32 absolute top-0 opacity-40" />
              <div className="absolute inset-0 border border-primary/10 rounded-sm" />
            </div>
          </div>

          {/* Floating badge: Award */}
          <div className="absolute -top-6 -right-6 glass-dark p-4 rounded-xl z-30 hero-float">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'rgba(200,150,90,0.15)' }}>
                <Icon name="StarIcon" size={20} className="text-primary" variant="solid" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-foreground">Top Rated</p>
                <p className="text-xs text-muted-foreground">2024 · 2025</p>
              </div>
            </div>
          </div>

          {/* Floating badge: Status */}
          <div className="absolute -bottom-6 -left-6 glass-dark p-4 rounded-xl z-30 hero-float">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-gold" />
              <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">Booking Open</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>);

}