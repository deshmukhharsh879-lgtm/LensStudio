import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export default sql;

/**
 * Auto-creates all tables. Safe to call multiple times.
 */
export async function ensureSchema() {
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id         SERIAL PRIMARY KEY,
      email      TEXT UNIQUE NOT NULL,
      name       TEXT,
      password   TEXT NOT NULL,
      role       TEXT NOT NULL DEFAULT 'user',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS bookings (
      id           TEXT PRIMARY KEY,
      client_name  TEXT NOT NULL,
      email        TEXT NOT NULL,
      phone        TEXT,
      service      TEXT NOT NULL,
      package_name TEXT NOT NULL,
      date         TEXT NOT NULL,
      time         TEXT NOT NULL,
      location     TEXT,
      notes        TEXT,
      status       TEXT NOT NULL DEFAULT 'pending',
      submitted_at TEXT NOT NULL,
      created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS contacts (
      id         SERIAL PRIMARY KEY,
      name       TEXT NOT NULL,
      email      TEXT NOT NULL,
      type       TEXT,
      date       TEXT,
      message    TEXT,
      read       BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}
