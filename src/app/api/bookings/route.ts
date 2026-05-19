import { NextRequest, NextResponse } from 'next/server';
import sql, { ensureSchema } from '@/lib/db';
import { verifyToken } from '@/lib/jwt';

function authFromRequest(req: NextRequest) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.replace('Bearer ', '').trim();
  return verifyToken(token);
}

// GET /api/bookings — admin only, returns all bookings
export async function GET(req: NextRequest) {
  try {
    await ensureSchema();
    const user = authFromRequest(req);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const bookings = await sql`
      SELECT * FROM bookings ORDER BY created_at DESC
    `;

    const mapped = bookings.map((b) => ({
      id: b.id,
      clientName: b.client_name,
      email: b.email,
      phone: b.phone,
      service: b.service,
      packageName: b.package_name,
      date: b.date,
      time: b.time,
      location: b.location,
      notes: b.notes,
      status: b.status,
      submittedAt: b.submitted_at,
    }));

    return NextResponse.json({ bookings: mapped });
  } catch (err) {
    console.error('GET bookings error:', err);
    return NextResponse.json({ error: 'Failed to fetch bookings.' }, { status: 500 });
  }
}

// POST /api/bookings — authenticated users only
export async function POST(req: NextRequest) {
  try {
    await ensureSchema();
    const user = authFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const body = await req.json();
    const {
      id, clientName, email, phone, service, packageName,
      date, time, location, notes, status, submittedAt,
    } = body;

    if (!id || !clientName || !email || !service || !packageName || !date || !time) {
      return NextResponse.json({ error: 'Missing required booking fields.' }, { status: 400 });
    }

    await sql`
      INSERT INTO bookings
        (id, client_name, email, phone, service, package_name, date, time, location, notes, status, submitted_at)
      VALUES
        (${id}, ${clientName}, ${email}, ${phone || ''}, ${service}, ${packageName},
         ${date}, ${time}, ${location || ''}, ${notes || ''}, ${status || 'pending'}, ${submittedAt})
    `;

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('POST booking error:', err);
    return NextResponse.json({ error: 'Failed to save booking.' }, { status: 500 });
  }
}
