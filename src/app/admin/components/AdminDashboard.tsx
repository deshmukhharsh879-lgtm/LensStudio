'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Icon from '@/components/ui/AppIcon';
import { getBookings, updateBookingStatus, Booking, BookingStatus } from '@/lib/bookingStore';
import { getToken } from '@/lib/auth';

const STATUS_CONFIG: Record<BookingStatus, { label: string; color: string; bg: string; border: string }> = {
  pending:   { label: 'Pending',   color: 'text-yellow-400', bg: 'bg-yellow-900/20', border: 'border-yellow-900/40' },
  confirmed: { label: 'Confirmed', color: 'text-green-400',  bg: 'bg-green-900/20',  border: 'border-green-900/40' },
  rejected:  { label: 'Rejected',  color: 'text-red-400',    bg: 'bg-red-900/20',    border: 'border-red-900/40' },
};

interface Contact {
  id: number;
  name: string;
  email: string;
  type: string;
  date: string;
  message: string;
  read: boolean;
  created_at: string;
}

interface AdminDashboardProps {
  adminEmail: string;
  onLogout: () => void;
}

type Tab = 'bookings' | 'inquiries';

export default function AdminDashboard({ adminEmail, onLogout }: AdminDashboardProps) {
  const [tab, setTab] = useState<Tab>('bookings');

  // Bookings state
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<BookingStatus | 'all'>('all');
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Inquiries state
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loadingContacts, setLoadingContacts] = useState(false);
  const [expandedContact, setExpandedContact] = useState<number | null>(null);

  const adminName = adminEmail.split('@')[0].replace(/\./g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  // ── Bookings ──────────────────────────────────────────────────
  const loadBookings = useCallback(async () => {
    setLoadingBookings(true);
    try { setBookings(await getBookings()); } catch { setBookings([]); } finally { setLoadingBookings(false); }
  }, []);

  useEffect(() => { loadBookings(); }, [loadBookings]);

  const handleUpdateStatus = async (id: string, status: BookingStatus) => {
    setUpdatingId(id);
    try { await updateBookingStatus(id, status); await loadBookings(); } finally { setUpdatingId(null); }
  };

  const filtered = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);
  const counts = {
    all: bookings.length,
    pending:   bookings.filter((b) => b.status === 'pending').length,
    confirmed: bookings.filter((b) => b.status === 'confirmed').length,
    rejected:  bookings.filter((b) => b.status === 'rejected').length,
  };

  // ── Inquiries ─────────────────────────────────────────────────
  const loadContacts = useCallback(async () => {
    setLoadingContacts(true);
    try {
      const token = getToken();
      const res = await fetch('/api/inquiries', { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      setContacts(data.contacts || []);
    } catch { setContacts([]); } finally { setLoadingContacts(false); }
  }, []);

  useEffect(() => { if (tab === 'inquiries') loadContacts(); }, [tab, loadContacts]);

  const markRead = async (id: number) => {
    const token = getToken();
    await fetch(`/api/inquiries/${id}`, { method: 'PATCH', headers: { Authorization: `Bearer ${token}` } });
    setContacts((prev) => prev.map((c) => c.id === id ? { ...c, read: true } : c));
  };

  const unreadCount = contacts.filter((c) => !c.read).length;

  return (
    <div className="min-h-screen pt-0 pb-20 relative">
      {/* Admin Header */}
      <div className="sticky top-0 z-50 border-b border-border" style={{ background: 'rgba(8,8,8,0.95)', backdropFilter: 'blur(20px)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-9 h-9 rounded-sm flex items-center justify-center" style={{ background: 'rgba(200,150,90,0.15)', border: '1px solid rgba(200,150,90,0.3)' }}>
              <Icon name="ShieldCheckIcon" size={18} className="text-primary" />
            </div>
            <div>
              <h1 className="font-display text-base font-semibold italic text-foreground">Admin Dashboard</h1>
              <p className="text-xs text-muted-foreground">{adminEmail}</p>
            </div>
          </div>
          <button onClick={onLogout} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-200 px-4 py-2 rounded-sm border border-border hover:border-primary/40">
            <Icon name="ArrowRightOnRectangleIcon" size={14} />
            Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Welcome */}
        <div className="mb-10">
          <span className="section-label block mb-2">Welcome back</span>
          <h2 className="font-display text-4xl font-black italic text-foreground mb-8">{adminName}</h2>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Bookings', value: counts.all,      icon: 'CalendarDaysIcon', color: 'text-foreground' },
              { label: 'Pending',        value: counts.pending,   icon: 'ClockIcon',        color: 'text-yellow-400' },
              { label: 'Confirmed',      value: counts.confirmed, icon: 'CheckCircleIcon',  color: 'text-green-400' },
              { label: 'Inquiries',      value: contacts.length,  icon: 'EnvelopeIcon',     color: 'text-primary' },
            ].map((stat) => (
              <div key={stat.label} className="glass-dark p-5 rounded-sm border border-border">
                <div className="flex items-center gap-3 mb-3">
                  <Icon name={stat.icon as 'CalendarDaysIcon'} size={18} className={stat.color} />
                  <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{stat.label}</span>
                </div>
                <p className={`text-3xl font-display font-black italic ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setTab('bookings')}
            className={`flex items-center gap-2 px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-200 ${tab === 'bookings' ? 'bg-primary text-primary-foreground' : 'glass-dark text-muted-foreground border border-border hover:text-foreground'}`}
          >
            <Icon name="CalendarDaysIcon" size={14} />
            Bookings ({counts.all})
          </button>
          <button
            onClick={() => setTab('inquiries')}
            className={`flex items-center gap-2 px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-200 relative ${tab === 'inquiries' ? 'bg-primary text-primary-foreground' : 'glass-dark text-muted-foreground border border-border hover:text-foreground'}`}
          >
            <Icon name="EnvelopeIcon" size={14} />
            Inquiries
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-black flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </div>

        {/* ── BOOKINGS TAB ─────────────────────────────────────── */}
        {tab === 'bookings' && (
          <>
            <div className="flex gap-2 mb-6 flex-wrap">
              {(['all', 'pending', 'confirmed', 'rejected'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200 ${filter === f ? 'bg-primary text-primary-foreground' : 'glass-dark text-muted-foreground hover:text-foreground border border-border'}`}
                >
                  {f === 'all' ? `All (${counts.all})` : `${f} (${counts[f]})`}
                </button>
              ))}
              <button onClick={loadBookings} className="ml-auto px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest glass-dark text-muted-foreground hover:text-foreground border border-border transition-all duration-200 flex items-center gap-1.5">
                <Icon name="ArrowPathIcon" size={12} />
                Refresh
              </button>
            </div>

            <div className="grid gap-4">
              {loadingBookings && (
                <div className="glass-dark p-12 rounded-sm text-center text-muted-foreground">
                  <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-sm">Loading bookings from database...</p>
                </div>
              )}
              {!loadingBookings && filtered.length === 0 && (
                <div className="glass-dark p-12 rounded-sm text-center text-muted-foreground">
                  <Icon name="CalendarDaysIcon" size={32} className="mx-auto mb-3 opacity-40" />
                  <p className="text-sm font-semibold mb-1">{bookings.length === 0 ? 'No bookings yet.' : 'No bookings in this category.'}</p>
                </div>
              )}
              {!loadingBookings && filtered.map((booking) => {
                const sc = STATUS_CONFIG[booking.status];
                const isUpdating = updatingId === booking.id;
                return (
                  <div key={booking.id} className="glass-dark rounded-sm border border-border hover:border-primary/30 transition-all duration-200">
                    <div className="p-6">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-3 flex-wrap">
                            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{booking.id}</span>
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border ${sc.color} ${sc.bg} ${sc.border}`}>
                              <span className="w-1.5 h-1.5 rounded-full bg-current" />{sc.label}
                            </span>
                            <span className="text-xs text-muted-foreground ml-auto">Submitted {booking.submittedAt}</span>
                          </div>
                          <h3 className="font-display text-xl font-semibold italic text-foreground mb-1">{booking.clientName}</h3>
                          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground mb-4">
                            <span className="flex items-center gap-1.5"><Icon name="EnvelopeIcon" size={13} />{booking.email}</span>
                            <span className="flex items-center gap-1.5"><Icon name="PhoneIcon" size={13} />{booking.phone}</span>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            {[{ label: 'Service', value: booking.service }, { label: 'Package', value: booking.packageName }, { label: 'Date', value: booking.date }, { label: 'Time', value: booking.time }].map((item) => (
                              <div key={item.label}>
                                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-0.5">{item.label}</p>
                                <p className="text-sm text-foreground font-medium">{item.value}</p>
                              </div>
                            ))}
                          </div>
                          {booking.location && <div className="mt-3 flex items-start gap-1.5 text-sm text-muted-foreground"><Icon name="MapPinIcon" size={13} className="mt-0.5 flex-shrink-0" />{booking.location}</div>}
                          {booking.notes && <div className="mt-3 p-3 rounded-sm text-xs text-muted-foreground italic" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>&ldquo;{booking.notes}&rdquo;</div>}
                        </div>
                        <div className="flex sm:flex-col gap-3 sm:w-36 flex-shrink-0">
                          <button onClick={() => handleUpdateStatus(booking.id, 'confirmed')} disabled={booking.status === 'confirmed' || isUpdating}
                            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-200 w-full ${booking.status === 'confirmed' ? 'bg-green-900/30 text-green-400 border border-green-900/40 cursor-default' : 'bg-green-900/20 text-green-400 border border-green-900/30 hover:bg-green-900/40'}`}>
                            {isUpdating ? <div className="w-3 h-3 border border-green-400/40 border-t-green-400 rounded-full animate-spin" /> : <Icon name="CheckIcon" size={14} />}
                            {booking.status === 'confirmed' ? 'Confirmed' : 'Confirm'}
                          </button>
                          <button onClick={() => handleUpdateStatus(booking.id, 'rejected')} disabled={booking.status === 'rejected' || isUpdating}
                            className={`flex items-center justify-center gap-2 px-4 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-200 w-full ${booking.status === 'rejected' ? 'bg-red-900/30 text-red-400 border border-red-900/40 cursor-default' : 'bg-red-900/20 text-red-400 border border-red-900/30 hover:bg-red-900/40'}`}>
                            {isUpdating ? <div className="w-3 h-3 border border-red-400/40 border-t-red-400 rounded-full animate-spin" /> : <Icon name="XMarkIcon" size={14} />}
                            {booking.status === 'rejected' ? 'Rejected' : 'Reject'}
                          </button>
                          {booking.status !== 'pending' && (
                            <button onClick={() => handleUpdateStatus(booking.id, 'pending')} disabled={isUpdating}
                              className="flex items-center justify-center gap-2 px-4 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all duration-200 w-full glass-dark text-muted-foreground border border-border hover:text-foreground hover:border-primary/30">
                              <Icon name="ArrowPathIcon" size={14} />Reset
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* ── INQUIRIES TAB ─────────────────────────────────────── */}
        {tab === 'inquiries' && (
          <div className="grid gap-4">
            <div className="flex justify-end mb-2">
              <button onClick={loadContacts} className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest glass-dark text-muted-foreground hover:text-foreground border border-border transition-all duration-200 flex items-center gap-1.5">
                <Icon name="ArrowPathIcon" size={12} />Refresh
              </button>
            </div>

            {loadingContacts && (
              <div className="glass-dark p-12 rounded-sm text-center text-muted-foreground">
                <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-3" />
                <p className="text-sm">Loading inquiries...</p>
              </div>
            )}

            {!loadingContacts && contacts.length === 0 && (
              <div className="glass-dark p-12 rounded-sm text-center text-muted-foreground">
                <Icon name="EnvelopeIcon" size={32} className="mx-auto mb-3 opacity-40" />
                <p className="text-sm font-semibold">No inquiries yet.</p>
                <p className="text-xs opacity-60 mt-1">Contact form submissions will appear here.</p>
              </div>
            )}

            {!loadingContacts && contacts.map((contact) => (
              <div key={contact.id} className={`glass-dark rounded-sm border transition-all duration-200 ${contact.read ? 'border-border' : 'border-primary/40'}`}>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(200,150,90,0.12)', border: '1px solid rgba(200,150,90,0.25)' }}>
                        <Icon name="UserIcon" size={16} className="text-primary" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground">{contact.name}</h3>
                          {!contact.read && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                        </div>
                        <p className="text-xs text-muted-foreground">{contact.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-right flex-shrink-0">
                      {contact.type && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest glass-dark border border-border text-muted-foreground">{contact.type}</span>
                      )}
                      <span className="text-xs text-muted-foreground">{new Date(contact.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>

                  {contact.date && (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                      <Icon name="CalendarDaysIcon" size={12} />
                      Event date: {contact.date}
                    </div>
                  )}

                  <div
                    className={`text-sm text-muted-foreground leading-relaxed cursor-pointer ${expandedContact === contact.id ? '' : 'line-clamp-2'}`}
                    onClick={() => setExpandedContact(expandedContact === contact.id ? null : contact.id)}
                  >
                    {contact.message}
                  </div>

                  <div className="flex items-center gap-3 mt-4">
                    <button onClick={() => setExpandedContact(expandedContact === contact.id ? null : contact.id)}
                      className="text-xs text-primary hover:text-accent transition-colors font-semibold">
                      {expandedContact === contact.id ? 'Show less' : 'Read more'}
                    </button>
                    <a href={`mailto:${contact.email}?subject=Re: Your LensStudio Inquiry`}
                      className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-sm border border-border hover:border-primary/40">
                      <Icon name="EnvelopeIcon" size={12} />Reply
                    </a>
                    {!contact.read && (
                      <button onClick={() => markRead(contact.id)}
                        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 rounded-sm border border-border hover:border-primary/40">
                        <Icon name="CheckIcon" size={12} />Mark read
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
