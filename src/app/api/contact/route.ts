import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import sql, { ensureSchema } from '@/lib/db';

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function POST(req: NextRequest) {
  try {
    await ensureSchema();
    const { name, email, type, date, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 });
    }

    // Save to Neon
    await sql`
      INSERT INTO contacts (name, email, type, date, message)
      VALUES (${name}, ${email}, ${type || null}, ${date || null}, ${message})
    `;

    // Send notification email to admin (free via Resend — 100/day, 3000/month)
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@lensstudio.com';
    if (process.env.RESEND_API_KEY && process.env.RESEND_API_KEY !== 'your-resend-api-key-here') {
      await resend.emails.send({
        from: 'LensStudio <onboarding@resend.dev>',
        to: adminEmail,
        subject: `New Inquiry from ${name}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
            <h2 style="color:#c8965a;">New Contact Inquiry — LensStudio</h2>
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px;color:#888;width:120px;">Name</td><td style="padding:8px;font-weight:600;">${name}</td></tr>
              <tr><td style="padding:8px;color:#888;">Email</td><td style="padding:8px;"><a href="mailto:${email}">${email}</a></td></tr>
              ${type ? `<tr><td style="padding:8px;color:#888;">Session Type</td><td style="padding:8px;">${type}</td></tr>` : ''}
              ${date ? `<tr><td style="padding:8px;color:#888;">Event Date</td><td style="padding:8px;">${date}</td></tr>` : ''}
              <tr><td style="padding:8px;color:#888;vertical-align:top;">Message</td><td style="padding:8px;">${message.replace(/\n/g, '<br/>')}</td></tr>
            </table>
            <p style="color:#888;font-size:12px;margin-top:24px;">Submitted via lensstudio.com contact form</p>
          </div>
        `,
      });

      // Also send confirmation to the user
      await resend.emails.send({
        from: 'LensStudio <onboarding@resend.dev>',
        to: email,
        subject: 'We received your inquiry — LensStudio',
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
            <h2 style="color:#c8965a;">Thanks for reaching out, ${name}!</h2>
            <p style="color:#ccc;">We've received your inquiry and will get back to you within 24 hours.</p>
            <p style="color:#888;">Here's a copy of what you sent:</p>
            <blockquote style="border-left:3px solid #c8965a;padding-left:16px;color:#aaa;">${message.replace(/\n/g, '<br/>')}</blockquote>
            <p style="color:#888;font-size:12px;margin-top:24px;">— The LensStudio Team</p>
          </div>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact error:', err);
    return NextResponse.json({ error: 'Failed to send inquiry. Please try again.' }, { status: 500 });
  }
}
