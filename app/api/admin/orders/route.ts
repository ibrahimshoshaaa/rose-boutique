import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { isAdmin } from "@/lib/admin";
import { hasDb, listOrders } from "@/lib/db";

const STATUSES = ["pending", "confirmed", "delivered", "cancelled"];

async function guard() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (!hasDb()) return NextResponse.json({ error: "Database is not configured." }, { status: 500 });
  return null;
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const orders = await listOrders();
  return NextResponse.json({ orders });
}

export async function PATCH(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const b = await req.json();
  const id = String(b.id ?? "");
  const status = String(b.status ?? "");
  if (!id || !STATUSES.includes(status)) {
    return NextResponse.json({ error: "Valid order id and status are required." }, { status: 400 });
  }
  const sql = neon(process.env.DATABASE_URL!);
  try {
    await sql`UPDATE orders SET status = ${status} WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("order status update failed", e);
    return NextResponse.json({ error: "Could not update the order." }, { status: 500 });
  }
}
