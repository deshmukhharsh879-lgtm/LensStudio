import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import sql, { ensureSchema } from '@/lib/db';
import { signToken } from '@/lib/jwt';

export async function POST(req: NextRequest) {
  try {
    await ensureSchema();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const lower = email.toLowerCase().trim();
    if (!lower.endsWith('@admin.com')) {
      return NextResponse.json({ error: 'Access denied. Only @admin.com accounts are allowed.' }, { status: 403 });
    }

    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 });
    }

    // Check if admin exists; if not, auto-provision (first-time setup)
    let [user] = await sql`SELECT * FROM users WHERE email = ${lower}`;

    if (!user) {
      const hash = await bcrypt.hash(password, 10);
      [user] = await sql`
        INSERT INTO users (email, password, role)
        VALUES (${lower}, ${hash}, 'admin')
        RETURNING *
      `;
    } else {
      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
      }
    }

    const token = signToken({ id: user.id, email: user.email, role: user.role, name: user.name });
    return NextResponse.json({ token, user: { email: user.email, name: user.name, role: user.role } });
  } catch (err) {
    console.error('Admin login error:', err);
    return NextResponse.json({ error: 'Login failed. Please try again.' }, { status: 500 });
  }
}
