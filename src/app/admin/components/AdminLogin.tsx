'use client';
import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppLogo from '@/components/ui/AppLogo';
import { apiAdminLogin, saveAuthSession } from '@/lib/auth';

interface AdminLoginProps {
  onLogin: (email: string) => void;
}

export default function AdminLogin({ onLogin }: AdminLoginProps) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    try {
      const result = await apiAdminLogin(form.email, form.password);
      if ('error' in result) {
        setError(result.error);
        return;
      }
      saveAuthSession(result.token, result.user);
      onLogin(result.user.email);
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
        <div className="flex flex-col items-center gap-3 mb-10">
          <div className="flex items-center gap-3">
            <AppLogo size={40} />
            <span className="font-display text-xl font-semibold tracking-tight text-foreground">LensStudio</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Admin Portal</span>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Restricted access — admin credentials required
          </p>
        </div>

        <div className="glass-dark p-8 rounded-sm border border-primary/20">
          <div className="flex items-center gap-3 mb-8 pb-6 border-b border-border">
            <div className="w-10 h-10 rounded-sm flex items-center justify-center" style={{ background: 'rgba(200,150,90,0.15)', border: '1px solid rgba(200,150,90,0.3)' }}>
              <Icon name="ShieldCheckIcon" size={20} className="text-primary" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold italic text-foreground">Admin Sign In</h2>
              <p className="text-xs text-muted-foreground">Use your @admin.com credentials</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground block mb-2">Admin Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="name@admin.com"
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
                  Verifying...
                </>
              ) : (
                <>
                  Access Dashboard
                  <Icon name="ArrowRightIcon" size={16} />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Icon name="LockClosedIcon" size={12} className="text-primary" />
          Restricted to @admin.com accounts only
        </div>
      </div>
    </div>
  );
}
