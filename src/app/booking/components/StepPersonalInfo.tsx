'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { BookingData } from './BookingFlow';

interface Props {
  data: BookingData;
  onChange: (d: Partial<BookingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepPersonalInfo({ data, onChange, onNext, onBack }: Props) {
  const canContinue = data.firstName && data.lastName && data.email && data.phone;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-3xl font-semibold italic text-foreground mb-2">Your Information</h2>
        <p className="text-sm text-muted-foreground">Tell us how to reach you and confirm your booking.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">First Name</label>
          <input
            type="text"
            required
            value={data.firstName}
            onChange={(e) => onChange({ firstName: e.target.value })}
            placeholder="First name"
            className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200"
          />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">Last Name</label>
          <input
            type="text"
            required
            value={data.lastName}
            onChange={(e) => onChange({ lastName: e.target.value })}
            placeholder="Last name"
            className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200"
          />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">Email Address</label>
          <input
            type="email"
            required
            value={data.email}
            onChange={(e) => onChange({ email: e.target.value })}
            placeholder="your@email.com"
            className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200"
          />
        </div>

        <div>
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">Phone Number</label>
          <input
            type="tel"
            required
            value={data.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
            placeholder="+1 (555) 000-0000"
            className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">Additional Notes</label>
        <textarea
          rows={4}
          value={data.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
          placeholder="Tell us about your vision, venue details, special requests..."
          className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200 resize-none"
        />
      </div>

      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-outline">
          <Icon name="ArrowLeftIcon" size={16} />
          Back
        </button>
        <button
          onClick={onNext}
          disabled={!canContinue}
          className={`btn-primary ${!canContinue ? 'opacity-40 cursor-not-allowed' : ''}`}
        >
          Review Booking
          <Icon name="ArrowRightIcon" size={16} />
        </button>
      </div>
    </div>
  );
}