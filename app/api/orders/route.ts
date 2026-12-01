import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";
import { generateOrderCode, hasDb, newId } from "@/lib/db";


const FREE_SHIPPING_OVER = 50;
const SHIPPING_FEE = 5;

type OrderItemBody = {
  productId?: string | null;
  name: string;
  price: number;
  qty: number;
  image: string;
};

function bad(msg: string, status = 400) {
  return NextResponse.json({ error: msg }, { status });
}

/** Create an order (COD). Body: { customerName, phone, address, items[] } */
export async function POST(req: Request) {
  let body: { customerName?: string; phone?: string; address?: string; items?: OrderItemBody[] };
  try {
    body = await req.json();
  } catch {
    return bad("Invalid JSON body.");
  }
  const customerName = (body.customerName ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const address = (body.address ?? "").trim();
  const items = Array.isArray(body.items) ? body.items : [];
  if (!customerName) return bad("Name is required.");
  if (!phone) return bad("Phone is required.");
  if (!address) return bad("Address is required.");
  if (items.length === 0) return bad("Your cart is empty.");
  for (const it of items) {
    if (!it.name || !(Number(it.price) > 0) || !(Number(it.qty) > 0)) return bad("Invalid cart item.");
  }

  const subtotal = items.reduce((n, it) => n + Number(it.price) * Number(it.qty), 0);
  const shipping = subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const code = generateOrderCode();
  const orderId = newId("ord");

  if (!hasDb()) {
    // No database configured (local dev): return a demo order, not persisted.
    return NextResponse.json({ code, subtotal, shipping, total, demo: true });
  }

  try {
    const sql = neon(process.env.DATABASE_URL!);
    await sql`
      INSERT INTO orders (id, code, customer_name, phone, address, subtotal, shipping, total, status)
      VALUES (${orderId}, ${code}, ${customerName}, ${phone}, ${address}, ${subtotal}, ${shipping}, ${total}, 'pending')
    `;
    for (const it of items) {
      await sql`
        INSERT INTO order_items (id, order_id, product_id, name, price, qty, image)
        VALUES (${newId("itm")}, ${orderId}, ${it.productId ?? null}, ${it.name}, ${Number(it.price)}, ${Number(it.qty)}, ${it.image})
      `;
    }
    return NextResponse.json({ code, subtotal, shipping, total });
  } catch (e) {
    console.error("order create failed", e);
    return bad("Could not save your order. Please try again.", 500);
  }
}

/** Track an order: GET /api/orders?code=R-XXXX */
export async function GET(req: Request) {
  const code = new URL(req.url).searchParams.get("code")?.trim().toUpperCase();
  if (!code) return bad("Order code is required.");
  if (!hasDb()) return bad("Order not found.", 404);
  try {
    const sql = neon(process.env.DATABASE_URL!);
    const orders = (await sql`
      SELECT id, code, customer_name, phone, address, subtotal, shipping, total, status, created_at
      FROM orders WHERE code = ${code} LIMIT 1
    `) as Record<string, unknown>[];
    if (orders.length === 0) return bad("Order not found.", 404);
    const o = orders[0];
    const items = (await sql`
      SELECT product_id, name, price, qty, image FROM order_items WHERE order_id = ${String(o.id)} ORDER BY name ASC
    `) as Record<string, unknown>[];
    return NextResponse.json({
      order: {
        code: String(o.code),
        customerName: String(o.customer_name),
        phone: String(o.phone),
        address: String(o.address),
        subtotal: Number(o.subtotal),
        shipping: Number(o.shipping),
        total: Number(o.total),
        status: String(o.status),
        createdAt: String(o.created_at),
        items: items.map((it) => ({
          productId: it.product_id == null ? null : String(it.product_id),
          name: String(it.name),
          price: Number(it.price),
          qty: Number(it.qty),
          image: String(it.image),
        })),
      },
    });
  } catch (e) {
    console.error("order lookup failed", e);
    return bad("Could not look up your order. Please try again.", 500);
  }
}
