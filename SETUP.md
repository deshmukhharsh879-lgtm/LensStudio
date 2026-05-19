# LensStudio — Free API Setup Guide

All services used are **100% free** on their free tiers.

---

## 1. Neon PostgreSQL (Database)
**Free tier:** 0.5 GB storage, unlimited API calls

1. Go to [console.neon.tech](https://console.neon.tech) and sign up
2. Click **New Project** → give it a name → **Create**
3. Go to **Connection Details** → copy the **Pooled connection string**
4. Paste it into `.env` as `DATABASE_URL`

> Tables are auto-created on first request — no migrations needed.

---

## 2. JWT Secret (Auth — no external service)
**Free:** runs entirely in your own server

Generate a secure secret by running this in your terminal:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
Paste the output into `.env` as `JWT_SECRET`.

---

## 3. Resend (Email notifications)
**Free tier:** 100 emails/day, 3,000/month — no credit card required

1. Go to [resend.com](https://resend.com) and sign up
2. Go to **API Keys** → **Create API Key** → copy it
3. Paste into `.env` as `RESEND_API_KEY`
4. Set `ADMIN_EMAIL` to the email address where you want contact inquiries delivered

> **Testing locally:** Resend's sandbox works without domain verification.  
> **Production:** Verify your domain at Resend → Domains for branded sender addresses.

---

## What each API powers

| API | What it does |
|-----|-------------|
| **Neon** | Stores users, bookings, and contact inquiries persistently |
| **JWT (built-in)** | Signs & verifies login tokens — no external auth service needed |
| **Resend** | Sends email to admin when contact form is submitted; sends confirmation to user |

---

## Running locally

```bash
# Install dependencies
npm install

# Add your keys to .env (see above)
# Then start the dev server:
npm run dev
```

Open [http://localhost:4028](http://localhost:4028)

---

## How auth works

- **Users** sign up/in with `@gmail.com` emails → can book sessions
- **Admins** sign in with `@admin.com` emails → first login auto-creates the account
- Passwords are hashed with bcrypt, sessions are JWT tokens (7-day expiry)
- No Supabase, no Firebase, no Auth0 — just your Neon DB + JWT
