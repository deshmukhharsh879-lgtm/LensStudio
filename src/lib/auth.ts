'use client';

export type UserRole = 'user' | 'admin' | 'invalid';

export interface AuthUser {
  email: string;
  role: UserRole;
  name?: string;
}

const TOKEN_KEY = 'lensstudio_token';
const USER_KEY = 'lensstudio_user';

// ── Token helpers ──────────────────────────────────────────────
export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function saveAuthSession(token: string, user: AuthUser): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getAuthUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function clearAuthUser(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

// ── API calls ──────────────────────────────────────────────────
export async function apiRegister(
  email: string,
  password: string,
  name?: string
): Promise<{ user: AuthUser; token: string } | { error: string }> {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name }),
  });
  const data = await res.json();
  if (!res.ok) return { error: data.error || 'Registration failed.' };
  return { user: data.user as AuthUser, token: data.token };
}

export async function apiLogin(
  email: string,
  password: string
): Promise<{ user: AuthUser; token: string } | { error: string }> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) return { error: data.error || 'Login failed.' };
  return { user: data.user as AuthUser, token: data.token };
}

export async function apiAdminLogin(
  email: string,
  password: string
): Promise<{ user: AuthUser; token: string } | { error: string }> {
  const res = await fetch('/api/auth/admin-login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) return { error: data.error || 'Login failed.' };
  return { user: data.user as AuthUser, token: data.token };
}

// Keep legacy helper for email validation
export function getEmailRole(email: string): UserRole {
  const lower = email.toLowerCase().trim();
  if (lower.endsWith('@admin.com')) return 'admin';
  if (lower.endsWith('@gmail.com')) return 'user';
  return 'invalid';
}
