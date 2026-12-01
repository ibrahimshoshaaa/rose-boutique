import { NextResponse } from "next/server";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { isAdmin } from "@/lib/admin";
import { DEFAULT_SETTINGS, hasDb } from "@/lib/db";

async function guard() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (!hasDb()) return NextResponse.json({ error: "Database is not configured." }, { status: 500 });
  return null;
}

async function ensureTable(sql: NeonQueryFunction<false, false>) {
  await sql`CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`;
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const sql = neon(process.env.DATABASE_URL!);
  try {
    await ensureTable(sql);
    const rows = (await sql`SELECT key, value FROM settings`) as { key: string; value: string }[];
    const settings = { ...DEFAULT_SETTINGS };
    for (const r of rows) {
      if (r.key in settings) settings[r.key as keyof typeof settings] = r.value;
    }
    return NextResponse.json({ settings });
  } catch (e) {
    console.error("settings read failed", e);
    return NextResponse.json({ settings: DEFAULT_SETTINGS });
  }
}

export async function POST(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const b = await req.json();
  const sql = neon(process.env.DATABASE_URL!);
  try {
    await ensureTable(sql);
    for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof typeof DEFAULT_SETTINGS)[]) {
      if (b[key] === undefined) continue;
      await sql`
        INSERT INTO settings (key, value) VALUES (${key}, ${String(b[key])})
        ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
      `;
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("settings save failed", e);
    return NextResponse.json({ error: "Could not save settings." }, { status: 500 });
  }
}
