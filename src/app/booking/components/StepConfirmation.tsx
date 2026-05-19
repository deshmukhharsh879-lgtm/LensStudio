'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { BookingData } from './BookingFlow';

interface Props {
  data: BookingData;
  onBack: () => void;
  onSubmit: () => void;
}

export default function StepConfirmation({ data, onBack, onSubmit }: Props) {
  const [agreed, setAgreed] = useState(false);

  const summaryRows: { label: string; value: string }[] = [
    { label: 'Service Type', value: data.serviceType },
    { label: 'Package', value: data.packageName },
    { label: 'Date', value: data.date },
    { label: 'Start Time', value: data.time },
    { label: 'Location', value: data.location || 'To be confirmed' },
    { label: 'Name', value: `${data.firstName} ${data.lastName}` },
    { label: 'Email', value: data.email },
    { label: 'Phone', value: data.phone },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-3xl font-semibold italic text-foreground mb-2">Confirm Your Booking</h2>
        <p className="text-sm text-muted-foreground">Review your details before submitting. We&apos;ll follow up within 24 hours to confirm availability.</p>
      </div>

      {/* Summary */}
      <div className="glass-dark rounded-sm divide-y divide-border">
        {summaryRows.map((row) => (
          <div key={row.label} className="flex justify-between items-center px-6 py-4">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{row.label}</span>
            <span className="text-sm font-medium text-foreground text-right max-w-xs">{row.value || '—'}</span>
          </div>
        ))}
        {data.notes && (
          <div className="px-6 py-4">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">Notes</span>
            <p className="text-sm text-foreground leading-relaxed">{data.notes}</p>
          </div>
        )}
      </div>

      {/* Deposit info */}
      <div className="flex items-start gap-4 p-5 rounded-sm border border-primary/20" style={{ background: 'rgba(200,150,90,0.05)' }}>
        <Icon name="InformationCircleIcon" size={20} className="text-primary shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-foreground mb-1">25% Retainer Required</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            After confirming availability, we&apos;ll send a contract and invoice for the 25% retainer deposit. Your date is secured only upon receipt of the signed contract and deposit.
          </p>
        </div>
      </div>

      {/* Terms agreement */}
      <label className="flex items-start gap-3 cursor-pointer group">
        <div className="relative shrink-0 mt-0.5">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="sr-only"
          />
          <div
            className={`w-5 h-5 rounded-sm border flex items-center justify-center transition-all duration-200 ${
              agreed ? 'bg-primary border-primary' : 'border-border group-hover:border-primary/50'
            }`}
          >
            {agreed && <Icon name="CheckIcon" size={12} className="text-primary-foreground" />}
          </div>
        </div>
        <span className="text-sm text-muted-foreground leading-relaxed">
          I agree to LensStudio&apos;s{' '}
          <span className="text-primary hover:text-accent transition-colors duration-200 cursor-pointer">Terms of Service</span>
          {' '}and{' '}
          <span className="text-primary hover:text-accent transition-colors duration-200 cursor-pointer">Cancellation Policy</span>.
          I understand a 25% retainer is required to secure my date.
        </span>
      </label>

      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn-outline">
          <Icon name="ArrowLeftIcon" size={16} />
          Back
        </button>
        <button
          onClick={onSubmit}
          disabled={!agreed}
          className={`btn-primary ${!agreed ? 'opacity-40 cursor-not-allowed' : ''}`}
        >
          Submit Booking Request
          <Icon name="CheckIcon" size={16} />
        </button>
      </div>
    </div>
  );
}