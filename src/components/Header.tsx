'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import { getAuthUser, clearAuthUser, AuthUser } from '@/lib/auth';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services-pricing' },
  { label: 'Booking', href: '/booking' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Read auth state on mount and whenever the page gains focus
  useEffect(() => {
    const syncAuth = () => setAuthUser(getAuthUser());
    syncAuth();
    window.addEventListener('focus', syncAuth);
    return () => window.removeEventListener('focus', syncAuth);
  }, []);

  const handleLogout = () => {
    clearAuthUser();
    setAuthUser(null);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
            <AppLogo size={36} className="transition-transform duration-300 group-hover:scale-105" />
            <span className="font-display text-lg font-semibold tracking-tight text-foreground hidden sm:block">
              LensStudio
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 glass-dark px-2 py-2 rounded-full">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest text-muted-foreground hover:text-foreground hover:bg-white/5 transition-all duration-200"
              >
                {link?.label}
              </Link>
            ))}
          </nav>

          {/* CTA / User */}
          <div className="hidden md:flex items-center gap-4">
            {authUser ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 glass-dark px-4 py-2 rounded-full border border-border">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(200,150,90,0.15)', border: '1px solid rgba(200,150,90,0.3)' }}>
                    <Icon name="UserIcon" size={12} className="text-primary" />
                  </div>
                  <span className="text-xs text-muted-foreground max-w-[140px] truncate">{authUser.email}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-200 px-4 py-2 rounded-full border border-border hover:border-primary/40"
                >
                  <Icon name="ArrowRightOnRectangleIcon" size={13} />
                  Logout
                </button>
              </div>
            ) : (
              <Link
                href="/booking"
                className="btn-primary text-xs py-3 px-6"
              >
                Book Session
                <Icon name="ArrowRightIcon" size={14} />
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-full glass-dark text-foreground transition-all duration-200"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            <Icon name={mobileOpen ? 'XMarkIcon' : 'Bars3Icon'} size={20} />
          </button>
        </div>
      </header>
      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col pt-24 pb-10 px-6"
          style={{ background: 'rgba(8,8,8,0.97)', backdropFilter: 'blur(24px)' }}
        >
          <nav className="flex flex-col gap-2 mt-8">
            {navLinks?.map((link) => (
              <Link
                key={link?.href}
                href={link?.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl font-display font-semibold italic text-foreground py-4 border-b border-border hover:text-primary transition-colors duration-200"
              >
                {link?.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-3">
            {authUser ? (
              <>
                <div className="flex items-center gap-3 glass-dark px-4 py-3 rounded-sm border border-border">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(200,150,90,0.15)', border: '1px solid rgba(200,150,90,0.3)' }}>
                    <Icon name="UserIcon" size={14} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Signed in as</p>
                    <p className="text-sm text-foreground font-semibold truncate">{authUser.email}</p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-sm text-sm font-bold uppercase tracking-widest text-muted-foreground border border-border hover:text-foreground hover:border-primary/40 transition-all duration-200"
                >
                  <Icon name="ArrowRightOnRectangleIcon" size={16} />
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/booking"
                onClick={() => setMobileOpen(false)}
                className="btn-primary w-full justify-center text-sm"
              >
                Book a Session
                <Icon name="ArrowRightIcon" size={16} />
              </Link>
            )}
          </div>
        </div>
      )}
    </>
  );
}