import { NextRequest, NextResponse } from 'next/server';
import sql, { ensureSchema } from '@/lib/db';
import { verifyToken } from '@/lib/jwt';

function authFromRequest(req: NextRequest) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.replace('Bearer ', '').trim();
  return verifyToken(token);
}

// PATCH /api/bookings/[id] — admin updates booking status
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await ensureSchema();
    const user = authFromRequest(req);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const { id } = await params;
    const { status } = await req.json();

    if (!['pending', 'confirmed', 'rejected'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status.' }, { status: 400 });
    }

    await sql`UPDATE bookings SET status = ${status} WHERE id = ${id}`;
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('PATCH booking error:', err);
    return NextResponse.json({ error: 'Failed to update booking.' }, { status: 500 });
  }
}
