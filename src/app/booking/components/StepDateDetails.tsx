'use client';
import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { BookingData } from './BookingFlow';

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM',
  '3:00 PM', '4:00 PM', '5:00 PM',
];

interface Props {
  data: BookingData;
  onChange: (d: Partial<BookingData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function StepDateDetails({ data, onChange, onNext, onBack }: Props) {
  const canContinue = data.date && data.time;

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-3xl font-semibold italic text-foreground mb-2">Date & Details</h2>
        <p className="text-sm text-muted-foreground">Select your preferred date and start time.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Date */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block">
            Event Date
          </label>
          <div className="relative">
            <input
              type="date"
              value={data.date}
              onChange={(e) => onChange({ date: e.target.value })}
              className="w-full bg-input border border-border rounded-sm px-4 py-4 text-sm text-foreground focus:outline-none focus:border-primary transition-colors duration-200 pr-10"
            />
            <Icon name="CalendarDaysIcon" size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
        </div>

        {/* Location */}
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block">
            Location / Venue
          </label>
          <div className="relative">
            <input
              type="text"
              value={data.location}
              onChange={(e) => onChange({ location: e.target.value })}
              placeholder="Venue name or address"
              className="w-full bg-input border border-border rounded-sm px-4 py-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200 pr-10"
            />
            <Icon name="MapPinIcon" size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Time slots */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block">
          Preferred Start Time
        </label>
        <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              onClick={() => onChange({ time: slot })}
              className={`py-3 px-2 rounded-sm border text-xs font-semibold transition-all duration-200 min-h-[44px] focus:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                data.time === slot
                  ? 'border-primary text-primary' :'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground'
              }`}
              style={{ background: data.time === slot ? 'rgba(200,150,90,0.08)' : 'var(--card)' }}
            >
              {slot}
            </button>
          ))}
        </div>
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
          Continue
          <Icon name="ArrowRightIcon" size={16} />
        </button>
      </div>
    </div>
  );
}