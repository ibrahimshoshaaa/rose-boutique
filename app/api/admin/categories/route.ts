import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { isAdmin } from "@/lib/admin";
import { hasDb, listCategories, newId, slugify } from "@/lib/db";

async function guard() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (!hasDb()) return NextResponse.json({ error: "Database is not configured." }, { status: 500 });
  return null;
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const categories = await listCategories();
  return NextResponse.json({ categories });
}

export async function POST(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const b = await req.json();
  const name = String(b.name ?? "").trim();
  if (!name) return NextResponse.json({ error: "Name is required." }, { status: 400 });
  const slug = slugify(b.slug ? String(b.slug) : name) || `category-${Date.now()}`;
  const sql = neon(process.env.DATABASE_URL!);
  try {
    await sql`
      INSERT INTO categories (id, name, slug, image, sort_order)
      VALUES (${newId("cat")}, ${name}, ${slug}, ${String(b.image ?? "/images/cat_fashion.jpg")}, ${Number(b.sortOrder ?? 0)})
    `;
    return NextResponse.json({ ok: true, slug });
  } catch (e) {
    console.error("category create failed", e);
    return NextResponse.json({ error: "Could not create the category. The link (slug) may already exist." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const b = await req.json();
  const id = String(b.id ?? "");
  if (!id) return NextResponse.json({ error: "Category id is required." }, { status: 400 });
  const sql = neon(process.env.DATABASE_URL!);
  try {
    await sql`
      UPDATE categories SET
        name = ${String(b.name)},
        image = ${String(b.image)},
        sort_order = ${Number(b.sortOrder ?? 0)}
      WHERE id = ${id}
    `;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("category update failed", e);
    return NextResponse.json({ error: "Could not update the category." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Category id is required." }, { status: 400 });
  const sql = neon(process.env.DATABASE_URL!);
  try {
    await sql`DELETE FROM categories WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("category delete failed", e);
    return NextResponse.json({ error: "Could not delete the category." }, { status: 500 });
  }
}
