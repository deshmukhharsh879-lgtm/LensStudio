'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import AppLogo from '@/components/ui/AppLogo';
import { apiLogin, apiRegister, saveAuthSession } from '@/lib/auth';

interface AuthGateProps {
  onAuth: (email: string, name?: string) => void;
}

export default function AuthGate({ onAuth }: AuthGateProps) {
  const router = useRouter();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const result =
        mode === 'signup'
          ? await apiRegister(form.email, form.password, form.name || undefined)
          : await apiLogin(form.email, form.password);

      if ('error' in result) {
        setError(result.error);
        return;
      }

      saveAuthSession(result.token, result.user);

      // If admin → redirect to admin dashboard
      if (result.user.role === 'admin') {
        router.push('/admin');
        return;
      }

      onAuth(result.user.email, result.user.name);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-20 relative">
      <div className="absolute inset-0 grid-dot-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] blob-gold pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center gap-3 mb-10">
          <div className="flex items-center gap-3">
            <AppLogo size={40} />
            <span className="font-display text-xl font-semibold tracking-tight text-foreground">LensStudio</span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            {mode === 'signin' ? 'Sign in to book your session' : 'Create an account to book'}
          </p>
        </div>

        <div className="glass-dark p-8 rounded-sm">
          {/* Mode toggle */}
          <div className="flex gap-1 p-1 glass-dark rounded-full mb-8">
            <button
              onClick={() => { setMode('signin'); setError(''); }}
              className={`flex-1 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 min-h-[44px] ${mode === 'signin' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode('signup'); setError(''); }}
              className={`flex-1 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 min-h-[44px] ${mode === 'signup' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'signup' && (
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200"
                />
              </div>
            )}

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">Password</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-input border border-border rounded-sm px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-200"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-sm text-red-400 bg-red-900/20 border border-red-900/30 rounded-sm px-4 py-3">
                <Icon name="ExclamationCircleIcon" size={16} />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`btn-primary w-full justify-center mt-2 ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  {mode === 'signin' ? 'Signing in...' : 'Creating account...'}
                </>
              ) : (
                <>
                  {mode === 'signin' ? 'Sign In & Continue' : 'Create Account & Continue'}
                  <Icon name="ArrowRightIcon" size={16} />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-muted-foreground mt-6">
            {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); }}
              className="text-primary hover:text-accent transition-colors duration-200 font-semibold"
            >
              {mode === 'signin' ? 'Create one' : 'Sign in'}
            </button>
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Icon name="LockClosedIcon" size={12} className="text-primary" />
          Your account is securely stored in our database
        </div>
      </div>
    </div>
  );
}
