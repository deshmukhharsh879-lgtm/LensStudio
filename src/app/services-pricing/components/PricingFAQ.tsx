'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

const faqs = [
  {
    q: 'How far in advance should I book?',
    a: 'We recommend booking 9–12 months in advance for weddings, especially for peak season (May–October). Events and portraits can often be booked 4–8 weeks out.',
  },
  {
    q: 'What is your payment structure?',
    a: 'A 25% retainer is due at signing to secure your date. The remaining balance is due 30 days before your event. We accept credit cards, bank transfer, and Zelle.',
  },
  {
    q: 'Do you travel for weddings?',
    a: 'Absolutely. We travel worldwide. Travel fees apply for events more than 50 miles from Los Angeles. International travel is quoted per project.',
  },
  {
    q: 'How long until I receive my photos?',
    a: 'Weddings are delivered within 6 weeks. Events within 3 weeks. Portraits within 2 weeks. Rush delivery (1–2 weeks) is available as an add-on.',
  },
  {
    q: 'Can I print and share my photos?',
    a: 'Yes. All packages include a personal print release. Commercial use requires the commercial license add-on. You can share images on social media with credit to @LensStudio.',
  },
];

export default function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <span className="section-label block mb-3">Common Questions</span>
          <h2 className="text-section-xl font-display font-black italic text-foreground leading-none">
            FAQ.
          </h2>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-border group">
              <button
                className="w-full py-6 flex items-center justify-between text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-primary min-h-[44px]"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span className="text-base md:text-lg font-display font-semibold italic text-foreground group-hover:text-primary transition-colors duration-200 pr-8">
                  {faq.q}
                </span>
                <Icon
                  name="PlusIcon"
                  size={20}
                  className="text-primary shrink-0 transition-transform duration-300"
                  style={{ transform: openIndex === i ? 'rotate(45deg)' : 'rotate(0deg)' } as React.CSSProperties}
                />
              </button>
              <div
                className="overflow-hidden transition-all duration-400"
                style={{ maxHeight: openIndex === i ? '200px' : '0px' }}
              >
                <p className="pb-6 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}