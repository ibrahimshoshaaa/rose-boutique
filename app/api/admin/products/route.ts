import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { isAdmin } from "@/lib/admin";
import { hasDb, listProducts, newId, slugify } from "@/lib/db";

async function guard() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  if (!hasDb()) return NextResponse.json({ error: "Database is not configured." }, { status: 500 });
  return null;
}

export async function GET() {
  const denied = await guard();
  if (denied) return denied;
  const products = await listProducts({ activeOnly: false });
  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const b = await req.json();
  const name = String(b.name ?? "").trim();
  const price = Number(b.price);
  if (!name || !(price > 0)) return NextResponse.json({ error: "Name and a valid price are required." }, { status: 400 });
  const slug = slugify(b.slug ? String(b.slug) : name) || `product-${Date.now()}`;
  const sql = neon(process.env.DATABASE_URL!);
  try {
    await sql`
      INSERT INTO products (id, slug, name, price, old_price, image, category_id, stock, sizes, featured, active)
      VALUES (${newId("prod")}, ${slug}, ${name}, ${price}, ${b.oldPrice ? Number(b.oldPrice) : null},
              ${String(b.image ?? "/images/prod_dress.jpg")}, ${b.categoryId ? String(b.categoryId) : null},
              ${Number(b.stock ?? 0)}, ${String(b.sizes ?? "S,M,L,XL")},
              ${Boolean(b.featured)}, ${b.active === false ? false : true})
    `;
    return NextResponse.json({ ok: true, slug });
  } catch (e) {
    console.error("product create failed", e);
    return NextResponse.json({ error: "Could not create the product. The link (slug) may already exist." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const b = await req.json();
  const id = String(b.id ?? "");
  if (!id) return NextResponse.json({ error: "Product id is required." }, { status: 400 });
  const sql = neon(process.env.DATABASE_URL!);
  try {
    await sql`
      UPDATE products SET
        name = ${String(b.name)},
        price = ${Number(b.price)},
        old_price = ${b.oldPrice ? Number(b.oldPrice) : null},
        image = ${String(b.image)},
        category_id = ${b.categoryId ? String(b.categoryId) : null},
        stock = ${Number(b.stock ?? 0)},
        sizes = ${String(b.sizes ?? "S,M,L,XL")},
        featured = ${Boolean(b.featured)},
        active = ${Boolean(b.active)},
        updated_at = now()
      WHERE id = ${id}
    `;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("product update failed", e);
    return NextResponse.json({ error: "Could not update the product." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const denied = await guard();
  if (denied) return denied;
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Product id is required." }, { status: 400 });
  const sql = neon(process.env.DATABASE_URL!);
  try {
    await sql`DELETE FROM products WHERE id = ${id}`;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("product delete failed", e);
    return NextResponse.json({ error: "Could not delete the product." }, { status: 500 });
  }
}
