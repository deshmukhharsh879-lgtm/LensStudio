'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import StepServiceSelect from './StepServiceSelect';
import StepDateDetails from './StepDateDetails';
import StepPersonalInfo from './StepPersonalInfo';
import StepConfirmation from './StepConfirmation';
import AuthGate from './AuthGate';
import { saveBooking, generateBookingId } from '@/lib/bookingStore';
import { clearAuthUser } from '@/lib/auth';

export type BookingData = {
  serviceType: string;
  packageName: string;
  date: string;
  time: string;
  location: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
};

const STEPS = ['Service', 'Date & Details', 'Your Info', 'Confirm'];

export default function BookingFlow() {
  const [authed, setAuthed] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [step, setStep] = useState(0);
  const [bookingData, setBookingData] = useState<BookingData>({
    serviceType: '',
    packageName: '',
    date: '',
    time: '',
    location: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleAuth = (email: string, name?: string) => {
    setAuthed(true);
    setUserEmail(email);
    // Pre-fill email from auth
    setBookingData((prev) => ({
      ...prev,
      email,
      firstName: name ? name.split(' ')[0] : prev.firstName,
      lastName: name ? name.split(' ').slice(1).join(' ') : prev.lastName,
    }));
  };

  const handleLogout = () => {
    clearAuthUser();
    setAuthed(false);
    setUserEmail('');
    setStep(0);
    setSubmitted(false);
    setBookingData({
      serviceType: '',
      packageName: '',
      date: '',
      time: '',
      location: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      notes: '',
    });
  };

  const handleSubmit = async () => {
    const now = new Date();
    const submittedAt = now.toISOString().split('T')[0];
    await saveBooking({
      id: generateBookingId(),
      clientName: `${bookingData.firstName} ${bookingData.lastName}`.trim(),
      email: bookingData.email || userEmail,
      phone: bookingData.phone,
      service: bookingData.serviceType,
      packageName: bookingData.packageName,
      date: bookingData.date,
      time: bookingData.time,
      location: bookingData.location,
      notes: bookingData.notes,
      status: 'pending',
      submittedAt,
    });
    setSubmitted(true);
  };

  if (!authed) {
    return <AuthGate onAuth={handleAuth} />;
  }

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-32 pb-20">
        <div className="max-w-lg w-full text-center space-y-8">
          <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center animate-pulse-gold" style={{ background: 'rgba(200,150,90,0.15)', border: '2px solid rgba(200,150,90,0.4)' }}>
            <Icon name="CheckIcon" size={36} className="text-primary" />
          </div>
          <h1 className="text-4xl font-display font-black italic text-foreground">Booking Submitted!</h1>
          <p className="text-muted-foreground leading-relaxed">
            Thank you, <strong className="text-foreground">{bookingData.firstName}</strong>. Your booking request for a <strong className="text-primary">{bookingData.serviceType}</strong> session has been received. We&apos;ll confirm within 24 hours.
          </p>
          <div className="glass-dark p-6 rounded-sm text-left space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Service</span>
              <span className="text-foreground font-semibold">{bookingData.serviceType}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Package</span>
              <span className="text-foreground font-semibold">{bookingData.packageName}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Date</span>
              <span className="text-foreground font-semibold">{bookingData.date}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Location</span>
              <span className="text-foreground font-semibold">{bookingData.location || 'TBD'}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">A confirmation email has been sent to <strong className="text-foreground">{bookingData.email || userEmail}</strong></p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Page header */}
        <div className="text-center mb-16">
          <span className="section-label block mb-3">Reserve Your Date</span>
          <h1 className="text-hero-xl font-display font-black italic text-foreground leading-none">
            Book a Session.
          </h1>
        </div>

        {/* Logged-in user bar */}
        <div className="flex items-center justify-between mb-8 glass-dark px-5 py-3 rounded-sm border border-border">
          <div className="flex items-center gap-2.5 text-sm">
            <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(200,150,90,0.15)', border: '1px solid rgba(200,150,90,0.3)' }}>
              <Icon name="UserIcon" size={14} className="text-primary" />
            </div>
            <span className="text-muted-foreground text-xs">Signed in as</span>
            <span className="text-foreground font-semibold text-xs">{userEmail}</span>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-200 px-3 py-1.5 rounded-sm border border-border hover:border-primary/40"
          >
            <Icon name="ArrowRightOnRectangleIcon" size={13} />
            Logout
          </button>
        </div>

        {/* Step indicator */}
        <div className="flex items-center justify-center mb-16">
          <div className="flex items-center gap-0">
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`w-10 h-10 rounded-sm flex items-center justify-center text-sm font-black transition-all duration-400 ${
                      i < step
                        ? 'bg-primary text-primary-foreground'
                        : i === step
                        ? 'border-2 border-primary text-primary' :'border border-border text-muted-foreground'
                    }`}
                  >
                    {i < step ? <Icon name="CheckIcon" size={16} /> : i + 1}
                  </div>
                  <span className={`text-xs font-bold uppercase tracking-widest hidden sm:block ${i === step ? 'text-primary' : 'text-muted-foreground'}`}>
                    {s}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`w-16 h-px mx-1 mb-6 transition-colors duration-400 ${i < step ? 'bg-primary' : 'bg-border'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 0 && (
              <StepServiceSelect
                data={bookingData}
                onChange={(d) => setBookingData((prev) => ({ ...prev, ...d }))}
                onNext={() => setStep(1)}
              />
            )}
            {step === 1 && (
              <StepDateDetails
                data={bookingData}
                onChange={(d) => setBookingData((prev) => ({ ...prev, ...d }))}
                onNext={() => setStep(2)}
                onBack={() => setStep(0)}
              />
            )}
            {step === 2 && (
              <StepPersonalInfo
                data={bookingData}
                onChange={(d) => setBookingData((prev) => ({ ...prev, ...d }))}
                onNext={() => setStep(3)}
                onBack={() => setStep(1)}
              />
            )}
            {step === 3 && (
              <StepConfirmation
                data={bookingData}
                onBack={() => setStep(2)}
                onSubmit={handleSubmit}
              />
            )}
          </div>

          {/* Booking Summary sidebar */}
          <div className="hidden lg:block">
            <div className="glass-dark p-6 rounded-sm sticky top-32 space-y-5">
              <h3 className="font-display text-lg font-semibold italic text-foreground border-b border-border pb-4">
                Booking Summary
              </h3>

              {[
                { label: 'Service', value: bookingData.serviceType || '—' },
                { label: 'Package', value: bookingData.packageName || '—' },
                { label: 'Date', value: bookingData.date || '—' },
                { label: 'Time', value: bookingData.time || '—' },
                { label: 'Location', value: bookingData.location || '—' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{item.label}</span>
                  <span className={`font-medium ${item.value === '—' ? 'text-muted-foreground' : 'text-foreground'}`}>
                    {item.value}
                  </span>
                </div>
              ))}

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon name="LockClosedIcon" size={12} className="text-primary" />
                  Secure & encrypted booking
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Icon name="ShieldCheckIcon" size={12} className="text-primary" />
                  25% retainer to confirm date
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}