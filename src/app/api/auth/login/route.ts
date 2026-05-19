import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import sql, { ensureSchema } from '@/lib/db';
import { signToken } from '@/lib/jwt';

const ADMIN_EMAIL = 'lensstudio@admin.com';
const ADMIN_PASSWORD = 'lensstudio';

export async function POST(req: NextRequest) {
  try {
    await ensureSchema();
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const lower = email.toLowerCase().trim();

    // ── Admin login ──────────────────────────────────────────────
    if (lower === ADMIN_EMAIL) {
      if (password !== ADMIN_PASSWORD) {
        return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
      }

      // Auto-provision admin if not in DB yet
      let [user] = await sql`SELECT * FROM users WHERE email = ${lower}`;
      if (!user) {
        const hash = await bcrypt.hash(password, 10);
        [user] = await sql`
          INSERT INTO users (email, password, role)
          VALUES (${lower}, ${hash}, 'admin')
          RETURNING *
        `;
      }

      const token = signToken({ id: user.id, email: user.email, role: 'admin', name: user.name });
      return NextResponse.json({ token, user: { email: user.email, name: user.name, role: 'admin' } });
    }

    // ── Block non-gmail accounts ─────────────────────────────────
    if (!lower.endsWith('@gmail.com')) {
      return NextResponse.json({ error: 'Access denied. Only registered user accounts can sign in.' }, { status: 403 });
    }

    // ── Regular user login ───────────────────────────────────────
    const [user] = await sql`SELECT * FROM users WHERE email = ${lower}`;
    if (!user) {
      return NextResponse.json({ error: 'No account found with this email.' }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
    }

    const token = signToken({ id: user.id, email: user.email, role: user.role, name: user.name });
    return NextResponse.json({ token, user: { email: user.email, name: user.name, role: user.role } });

  } catch (err) {
    console.error('Login error:', err);
    return NextResponse.json({ error: 'Login failed. Please try again.' }, { status: 500 });
  }
}
