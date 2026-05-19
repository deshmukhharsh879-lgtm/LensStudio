import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookingFlow from '@/app/booking/components/BookingFlow';

export default function BookingPage() {
  return (
    <main className="relative overflow-x-hidden bg-background min-h-screen">
      <Header />
      <BookingFlow />
      <Footer />
    </main>
  );
}