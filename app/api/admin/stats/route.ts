import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { getStats } from "@/lib/db";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  const stats = await getStats();
  return NextResponse.json({ stats });
}
