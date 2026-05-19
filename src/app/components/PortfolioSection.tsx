'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const portfolioItems = [
{
  id: 1,
  title: 'The Harrington Wedding',
  category: 'Wedding',
  location: 'Napa Valley, CA',
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_12ba38869-1772258461616.png",
  alt: 'Couple exchanging vows in a vineyard at sunset, warm amber light, deep atmospheric shadows framing the ceremony arch',
  colSpan: 2,
  rowSpan: 1
},
{
  id: 2,
  title: 'Gala Noir — Tech Summit',
  category: 'Event',
  location: 'San Francisco, CA',
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1125d6e22-1776260867032.png",
  alt: 'Corporate gala in a dark ballroom, stage bathed in deep blue spotlights, dramatic low-key event photography',
  colSpan: 1,
  rowSpan: 2
},
{
  id: 3,
  title: 'Bridal Portrait',
  category: 'Portrait',
  location: 'Los Angeles, CA',
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_149f2f0a6-1772257513720.png",
  alt: 'Close-up bridal portrait with dramatic window light, deep shadows on one side, moody cinematic bridal photography',
  colSpan: 1,
  rowSpan: 1
},
{
  id: 4,
  title: 'First Dance',
  category: 'Wedding',
  location: 'Chicago, IL',
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_18328c619-1766246621369.png",
  alt: 'Couple first dance in a dimly lit ballroom, warm golden spotlights, elegant wedding reception atmosphere',
  colSpan: 1,
  rowSpan: 1
},
{
  id: 5,
  title: 'Golden Hour Ceremony',
  category: 'Wedding',
  location: 'Sedona, AZ',
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1e0b77741-1772255684152.png",
  alt: 'Outdoor wedding ceremony at golden hour, silhouette of couple against dramatic orange and amber sky, desert landscape',
  colSpan: 3,
  rowSpan: 1
}];


export default function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-slide-up');
            (entry.target as HTMLElement).style.opacity = '1';
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.portfolio-card');
    cards?.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="portfolio" ref={sectionRef} className="py-24 px-6 relative">
      {/* Background blob */}
      <div className="absolute top-0 left-1/4 w-96 h-96 blob-warm pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-border pb-8">
          <div>
            <span className="section-label block mb-3">Portfolio Highlights</span>
            <h2 className="text-section-xl font-display font-black text-foreground italic leading-none">
              The Work.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground leading-relaxed">
            A curated selection of weddings, events, and portraits — each image a deliberate composition of light and shadow.
          </p>
        </div>

        {/* Bento Grid
           AUDIT:
           Row 1: [col-1-2: WeddingLarge cs-2] [col-3: EventPortrait cs-1 rs-2]
           Row 2: [col-1: BridalDetail cs-1] [col-2: ReceptionDance cs-1] [col-3: OCCUPIED]
           Row 3: [col-1-3: GoldenHour cs-3]
           Placed 5/5 ✓
          */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3" style={{ gridAutoRows: '320px' }}>
          {/* Card 1: WeddingLarge - col-span-2 */}
          <div
            className="portfolio-card opacity-100 relative overflow-hidden rounded-sm group cursor-pointer md:col-span-2"
            style={{ transitionDelay: '0ms' }}>
            
            <AppImage
              src={portfolioItems[0].src}
              alt={portfolioItems[0].alt}
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover transition-transform duration-1000 ease-spring group-hover:scale-105" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">{portfolioItems[0].category}</span>
              <h3 className="font-display text-xl font-semibold italic text-foreground mt-1">{portfolioItems[0].title}</h3>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Icon name="MapPinIcon" size={12} />
                {portfolioItems[0].location}
              </p>
            </div>
          </div>

          {/* Card 2: EventPortrait - col-span-1, row-span-2 */}
          <div
            className="portfolio-card opacity-100 relative overflow-hidden rounded-sm group cursor-pointer md:col-span-1 md:row-span-2"
            style={{ transitionDelay: '100ms' }}>
            
            <AppImage
              src={portfolioItems[1].src}
              alt={portfolioItems[1].alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-1000 ease-spring group-hover:scale-105" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">{portfolioItems[1].category}</span>
              <h3 className="font-display text-xl font-semibold italic text-foreground mt-1">{portfolioItems[1].title}</h3>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Icon name="MapPinIcon" size={12} />
                {portfolioItems[1].location}
              </p>
            </div>
          </div>

          {/* Card 3: BridalDetail - col-span-1 */}
          <div
            className="portfolio-card opacity-100 relative overflow-hidden rounded-sm group cursor-pointer"
            style={{ transitionDelay: '200ms' }}>
            
            <AppImage
              src={portfolioItems[2].src}
              alt={portfolioItems[2].alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-1000 ease-spring group-hover:scale-105" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">{portfolioItems[2].category}</span>
              <h3 className="font-display text-lg font-semibold italic text-foreground mt-1">{portfolioItems[2].title}</h3>
            </div>
          </div>

          {/* Card 4: ReceptionDance - col-span-1 */}
          <div
            className="portfolio-card opacity-100 relative overflow-hidden rounded-sm group cursor-pointer"
            style={{ transitionDelay: '300ms' }}>
            
            <AppImage
              src={portfolioItems[3].src}
              alt={portfolioItems[3].alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-1000 ease-spring group-hover:scale-105" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">{portfolioItems[3].category}</span>
              <h3 className="font-display text-lg font-semibold italic text-foreground mt-1">{portfolioItems[3].title}</h3>
            </div>
          </div>

          {/* Card 5: GoldenHour - col-span-3 */}
          <div
            className="portfolio-card opacity-100 relative overflow-hidden rounded-sm group cursor-pointer md:col-span-3"
            style={{ transitionDelay: '400ms' }}>
            
            <AppImage
              src={portfolioItems[4].src}
              alt={portfolioItems[4].alt}
              fill
              sizes="100vw"
              className="object-cover transition-transform duration-1000 ease-spring group-hover:scale-105" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">{portfolioItems[4].category}</span>
              <h3 className="font-display text-2xl font-semibold italic text-foreground mt-1">{portfolioItems[4].title}</h3>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <Icon name="MapPinIcon" size={12} />
                {portfolioItems[4].location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}