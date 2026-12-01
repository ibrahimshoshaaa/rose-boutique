// Rose Boutique — data layer (Neon Postgres via the serverless HTTP driver).
// No Prisma: the sandbox proxy blocks Prisma's engine download, and the Neon
// driver needs no binaries. Tables are created with db/schema.sql in Neon.

import { neon, NeonQueryFunction } from "@neondatabase/serverless";

export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string;
  sortOrder: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  oldPrice: number | null;
  image: string;
  categoryId: string | null;
  categorySlug?: string | null;
  categoryName?: string | null;
  stock: number;
  sizes: string;
  featured: boolean;
  active: boolean;
};

export type OrderItemInput = {
  productId: string | null;
  name: string;
  price: number;
  qty: number;
  image: string;
};

export type OrderRow = {
  id: string;
  code: string;
  customerName: string;
  phone: string;
  address: string;
  subtotal: number;
  shipping: number;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItemInput[];
};

/* ---------- seed data: the design's own content (homepage fallback too) ---------- */

export const SEED_CATEGORIES: Category[] = [
  { id: "cat-women", name: "Women", slug: "women", image: "/images/cat_women.jpg", sortOrder: 1 },
  { id: "cat-men", name: "Men", slug: "men", image: "/images/cat_men.jpg", sortOrder: 2 },
  { id: "cat-fashion", name: "Fashion", slug: "fashion", image: "/images/cat_fashion.jpg", sortOrder: 3 },
  { id: "cat-accessories", name: "Accessories", slug: "accessories", image: "/images/cat_accessories.jpg", sortOrder: 4 },
];

export const SEED_PRODUCTS: Product[] = [
  { id: "prod-dress", slug: "elegant-embroidered-dress", name: "Elegant Embroidered Dress", price: 49.99, oldPrice: 69.99, image: "/images/prod_dress.jpg", categoryId: "cat-women", categorySlug: "women", categoryName: "Women", stock: 25, sizes: "S,M,L,XL", featured: true, active: true },
  { id: "prod-polo", slug: "classic-polo-t-shirt", name: "Classic Polo T-Shirt", price: 29.99, oldPrice: 39.99, image: "/images/prod_polo.jpg", categoryId: "cat-men", categorySlug: "men", categoryName: "Men", stock: 40, sizes: "S,M,L,XL", featured: true, active: true },
  { id: "prod-maxi", slug: "floral-maxi-dress", name: "Floral Maxi Dress", price: 44.99, oldPrice: 59.99, image: "/images/prod_maxi.jpg", categoryId: "cat-women", categorySlug: "women", categoryName: "Women", stock: 30, sizes: "S,M,L,XL", featured: true, active: true },
];

/** Images the admin can pick from when adding a product (the 12 HD images). */
export const STORE_IMAGES = [
  "/images/hero_woman.jpg",
  "/images/cat_women.jpg",
  "/images/cat_men.jpg",
  "/images/cat_fashion.jpg",
  "/images/cat_accessories.jpg",
  "/images/offer_rack.jpg",
  "/images/prod_dress.jpg",
  "/images/prod_polo.jpg",
  "/images/prod_maxi.jpg",
  "/images/mens_man.jpg",
  "/images/bags.jpg",
  "/images/rose_line.jpg",
];

/* ---------- db access (falls back to seed data when no DATABASE_URL) ---------- */

let sql: NeonQueryFunction<false, false> | null = null;
function getSql() {
  if (sql) return sql;
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  sql = neon(url);
  return sql;
}

export const hasDb = () => Boolean(process.env.DATABASE_URL);

function toProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    price: Number(row.price),
    oldPrice: row.old_price == null ? null : Number(row.old_price),
    image: String(row.image),
    categoryId: row.category_id == null ? null : String(row.category_id),
    categorySlug: row.category_slug == null ? null : String(row.category_slug),
    categoryName: row.category_name == null ? null : String(row.category_name),
    stock: Number(row.stock),
    sizes: String(row.sizes),
    featured: Boolean(row.featured),
    active: Boolean(row.active),
  };
}

function toCategory(row: Record<string, unknown>): Category {
  return {
    id: String(row.id),
    name: String(row.name),
    slug: String(row.slug),
    image: String(row.image),
    sortOrder: Number(row.sort_order),
  };
}

export async function listCategories(): Promise<Category[]> {
  const db = getSql();
  if (!db) return SEED_CATEGORIES;
  try {
    const rows = (await db`SELECT id, name, slug, image, sort_order FROM categories ORDER BY sort_order ASC, name ASC`) as Record<string, unknown>[];
    return rows.map(toCategory);
  } catch {
    return SEED_CATEGORIES;
  }
}

export async function listProducts(opts?: { categorySlug?: string; featuredOnly?: boolean; activeOnly?: boolean }): Promise<Product[]> {
  const db = getSql();
  if (!db) {
    let out = SEED_PRODUCTS;
    if (opts?.categorySlug) out = out.filter((p) => p.categorySlug === opts.categorySlug);
    if (opts?.featuredOnly) out = out.filter((p) => p.featured);
    if (opts?.activeOnly !== false) out = out.filter((p) => p.active);
    return out;
  }
  try {
    const rows = (await db`
      SELECT p.id, p.slug, p.name, p.price, p.old_price, p.image, p.category_id,
             p.stock, p.sizes, p.featured, p.active,
             c.slug AS category_slug, c.name AS category_name
      FROM products p LEFT JOIN categories c ON c.id = p.category_id
      WHERE (${opts?.activeOnly !== false}::boolean = FALSE OR p.active = TRUE)
        AND (${opts?.featuredOnly ? true : false}::boolean = FALSE OR p.featured = TRUE)
        AND (${opts?.categorySlug ?? null}::text IS NULL OR c.slug = ${opts?.categorySlug ?? null})
      ORDER BY p.created_at DESC
    `) as Record<string, unknown>[];
    return rows.map(toProduct);
  } catch {
    return SEED_PRODUCTS;
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const all = await listProducts({ activeOnly: false });
  return all.find((p) => p.slug === slug) ?? null;
}

export function generateOrderCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `R-${s}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function newId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
