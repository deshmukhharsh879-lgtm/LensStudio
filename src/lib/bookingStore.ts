'use client';

import { getToken } from './auth';

export type BookingStatus = 'pending' | 'confirmed' | 'rejected';

export interface Booking {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  service: string;
  packageName: string;
  date: string;
  time: string;
  location: string;
  notes: string;
  status: BookingStatus;
  submittedAt: string;
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function getBookings(): Promise<Booking[]> {
  const res = await fetch('/api/bookings', { headers: authHeaders() });
  if (!res.ok) return [];
  const data = await res.json();
  return data.bookings as Booking[];
}

export async function saveBooking(booking: Booking): Promise<boolean> {
  const res = await fetch('/api/bookings', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(booking),
  });
  return res.ok;
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<boolean> {
  const res = await fetch(`/api/bookings/${id}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });
  return res.ok;
}

export function generateBookingId(): string {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  const ts = Date.now().toString(36).toUpperCase().slice(-4);
  return `BK-${ts}${rand}`;
}
