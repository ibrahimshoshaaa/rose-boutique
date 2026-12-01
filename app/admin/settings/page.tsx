export const instant = false;
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAdmin } from "@/lib/admin";
import { AdminShell } from "@/components/admin";
import SettingsForm from "./SettingsForm";
import { DEFAULT_SETTINGS } from "@/lib/db";
import { neon } from "@neondatabase/serverless";
import { hasDb } from "@/lib/db";

export const metadata = { title: "Settings — Rose Boutique Admin" };

async function loadSettings() {
  if (!hasDb()) return DEFAULT_SETTINGS;
  try {
    const sql = neon(process.env.DATABASE_URL!);
    await sql`CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`;
    const rows = (await sql`SELECT key, value FROM settings`) as { key: string; value: string }[];
    const settings = { ...DEFAULT_SETTINGS };
    for (const r of rows) {
      if (r.key in settings) settings[r.key as keyof typeof settings] = r.value;
    }
    return settings;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default async function AdminSettingsPage() {
  await connection();
  if (!(await isAdmin())) redirect("/admin/login");
  const settings = await loadSettings();
  return (
    <AdminShell title="Settings">
      <SettingsForm initial={settings} />
    </AdminShell>
  );
}
