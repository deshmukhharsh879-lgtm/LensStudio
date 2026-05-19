'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const packages = {
  wedding: [
    {
      name: 'Essential',
      price: '$3,200',
      duration: '8 hours',
      description: 'Perfect for intimate weddings and elopements.',
      features: [
        '8 hours of coverage',
        'One lead photographer',
        '500+ edited images',
        'Private online gallery (1 year)',
        'High-resolution digital files',
        'Print release included',
      ],
      highlighted: false,
    },
    {
      name: 'Signature',
      price: '$5,400',
      duration: '10 hours',
      description: 'Our most popular — full day with a second shooter.',
      features: [
        '10 hours of coverage',
        'Lead + second photographer',
        '800+ edited images',
        'Private online gallery (3 years)',
        'High-resolution digital files',
        'Engagement session included',
        'Same-day preview (20 images)',
        'Custom USB delivery',
      ],
      highlighted: true,
    },
    {
      name: 'Cinematic',
      price: '$8,800',
      duration: '12 hours',
      description: 'The full LensStudio experience — two photographers, video.',
      features: [
        '12 hours of coverage',
        'Lead + second photographer',
        '1,200+ edited images',
        'Private online gallery (5 years)',
        'Cinematic highlight film (6–8 min)',
        'Engagement session included',
        'Same-day preview (40 images)',
        'Premium album (30 pages)',
        'Priority editing (3 weeks)',
      ],
      highlighted: false,
    },
  ],
  events: [
    {
      name: 'Half Day',
      price: '$1,800',
      duration: '4 hours',
      description: 'Ideal for corporate meetings, product launches.',
      features: [
        '4 hours of coverage',
        'One photographer',
        '300+ edited images',
        'Online gallery (1 year)',
        'Commercial license',
        'Next-day preview',
      ],
      highlighted: false,
    },
    {
      name: 'Full Day',
      price: '$3,200',
      duration: '8 hours',
      description: 'Galas, conferences, multi-session events.',
      features: [
        '8 hours of coverage',
        'One photographer',
        '600+ edited images',
        'Online gallery (2 years)',
        'Commercial license',
        'Same-day preview (30 images)',
        'Event recap video (optional add-on)',
      ],
      highlighted: true,
    },
    {
      name: 'Multi-Day',
      price: 'Custom',
      duration: 'Custom',
      description: 'Annual conferences, festivals, multi-day events.',
      features: [
        'Multi-day coverage',
        'Team of photographers',
        'Unlimited edited images',
        'Permanent gallery license',
        'Full commercial rights',
        'Dedicated account manager',
        'Rush delivery available',
      ],
      highlighted: false,
    },
  ],
  portraits: [
    {
      name: 'Classic',
      price: '$650',
      duration: '2 hours',
      description: 'Headshots, personal branding, individual portraits.',
      features: [
        '2-hour session',
        '1 location',
        '80+ edited images',
        'Online gallery (1 year)',
        'Print-ready files',
        '2 outfit changes',
      ],
      highlighted: false,
    },
    {
      name: 'Editorial',
      price: '$1,200',
      duration: '3 hours',
      description: 'Magazine-quality imagery for brands and creatives.',
      features: [
        '3-hour session',
        '2 locations',
        '150+ edited images',
        'Online gallery (2 years)',
        'Commercial license',
        'Styling consultation',
        'Mood board development',
      ],
      highlighted: true,
    },
    {
      name: 'Campaign',
      price: '$2,400',
      duration: 'Full day',
      description: 'Full brand campaigns, lookbooks, editorial spreads.',
      features: [
        'Full-day session',
        'Multiple locations',
        '300+ edited images',
        'Full commercial rights',
        'Art direction included',
        'Hair & makeup coordination',
        'Retouching included',
      ],
      highlighted: false,
    },
  ],
};

type Category = 'wedding' | 'events' | 'portraits';

export default function PricingCards() {
  const [activeCategory, setActiveCategory] = useState<Category>('wedding');

  const categories: { key: Category; label: string }[] = [
    { key: 'wedding', label: 'Wedding' },
    { key: 'events', label: 'Events' },
    { key: 'portraits', label: 'Portraits' },
  ];

  return (
    <section className="py-12 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 mb-16">
          <div className="flex items-center gap-1 glass-dark p-1.5 rounded-full">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 min-h-[44px] ${
                  activeCategory === cat.key
                    ? 'bg-primary text-primary-foreground shadow-lg'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {packages[activeCategory].map((pkg, i) => (
            <div
              key={pkg.name}
              className={`relative flex flex-col rounded-sm border transition-all duration-500 overflow-hidden ${
                pkg.highlighted
                  ? 'border-primary/50 shadow-[0_0_60px_rgba(200,150,90,0.12)]'
                  : 'border-border hover:border-primary/30'
              }`}
              style={{
                background: pkg.highlighted ? 'rgba(200,150,90,0.06)' : 'var(--card)',
              }}
            >
              {pkg.highlighted && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
              )}

              {pkg.highlighted && (
                <div className="absolute top-4 right-4">
                  <span className="text-xs font-black uppercase tracking-widest text-primary-foreground px-3 py-1 rounded-full" style={{ background: 'var(--primary)' }}>
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-8 pb-6 border-b border-border">
                <p className="section-label mb-2">{pkg.name}</p>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-display font-black text-foreground">{pkg.price}</span>
                  {pkg.price !== 'Custom' && (
                    <span className="text-xs text-muted-foreground uppercase tracking-widest">/ {pkg.duration}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{pkg.description}</p>
              </div>

              <div className="p-8 flex-1">
                <ul className="space-y-3">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <Icon name="CheckIcon" size={14} className="text-primary mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 pt-0">
                <Link
                  href="/booking"
                  className={`w-full justify-center inline-flex items-center gap-2 py-4 px-6 text-xs font-bold uppercase tracking-widest transition-all duration-300 rounded-sm ${
                    pkg.highlighted
                      ? 'btn-primary' :'btn-outline'
                  }`}
                >
                  {pkg.price === 'Custom' ? 'Get a Quote' : 'Book This Package'}
                  <Icon name="ArrowRightIcon" size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}