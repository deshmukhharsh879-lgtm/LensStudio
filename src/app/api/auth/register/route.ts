import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import sql, { ensureSchema } from '@/lib/db';
import { signToken } from '@/lib/jwt';

function getRole(email: string): string {
  const lower = email.toLowerCase().trim();
  if (lower.endsWith('@admin.com')) return 'admin';
  if (lower.endsWith('@gmail.com')) return 'user';
  return 'invalid';
}

export async function POST(req: NextRequest) {
  try {
    await ensureSchema();
    const { email, password, name } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 });
    }

    const role = getRole(email);
    if (role === 'invalid') {
      return NextResponse.json({ error: 'Invalid email domain. Only @gmail.com accounts can register.' }, { status: 400 });
    }
    if (role === 'admin') {
      return NextResponse.json({ error: 'Admin accounts cannot register through this form.' }, { status: 400 });
    }

    // Check existing
    const existing = await sql`SELECT id FROM users WHERE email = ${email.toLowerCase().trim()}`;
    if (existing.length > 0) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }

    const hash = await bcrypt.hash(password, 10);
    const [user] = await sql`
      INSERT INTO users (email, name, password, role)
      VALUES (${email.toLowerCase().trim()}, ${name || null}, ${hash}, ${role})
      RETURNING id, email, name, role
    `;

    const token = signToken({ id: user.id, email: user.email, role: user.role, name: user.name });
    return NextResponse.json({ token, user: { email: user.email, name: user.name, role: user.role } });
  } catch (err) {
    console.error('Register error:', err);
    return NextResponse.json({ error: 'Registration failed. Please try again.' }, { status: 500 });
  }
}
