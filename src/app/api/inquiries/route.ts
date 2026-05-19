import { NextRequest, NextResponse } from 'next/server';
import sql, { ensureSchema } from '@/lib/db';
import { verifyToken } from '@/lib/jwt';

function authFromRequest(req: NextRequest) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.replace('Bearer ', '').trim();
  return verifyToken(token);
}

// GET /api/inquiries — admin only
export async function GET(req: NextRequest) {
  try {
    await ensureSchema();
    const user = authFromRequest(req);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const contacts = await sql`
      SELECT * FROM contacts ORDER BY created_at DESC
    `;

    return NextResponse.json({ contacts });
  } catch (err) {
    console.error('GET inquiries error:', err);
    return NextResponse.json({ error: 'Failed to fetch inquiries.' }, { status: 500 });
  }
}
