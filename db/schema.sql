-- Rose Boutique — database schema (Postgres / Neon)
-- Run this in the Neon SQL editor (console.neon.tech) for rose-boutique-db.
-- Idempotent: safe to run more than once.

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  image TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  old_price NUMERIC(10,2),
  image TEXT NOT NULL,
  category_id TEXT REFERENCES categories(id) ON DELETE SET NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  sizes TEXT NOT NULL DEFAULT 'S,M,L,XL',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  address TEXT NOT NULL,
  subtotal NUMERIC(10,2) NOT NULL,
  shipping NUMERIC(10,2) NOT NULL,
  total NUMERIC(10,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT,
  name TEXT NOT NULL,
  price NUMERIC(10,2) NOT NULL,
  qty INTEGER NOT NULL,
  image TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(active);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);

-- Seed: the 4 categories + 3 products from the design (same as the homepage).
INSERT INTO categories (id, name, slug, image, sort_order) VALUES
  ('cat-women', 'Women', 'women', '/images/cat_women.jpg', 1),
  ('cat-men', 'Men', 'men', '/images/cat_men.jpg', 2),
  ('cat-fashion', 'Fashion', 'fashion', '/images/cat_fashion.jpg', 3),
  ('cat-accessories', 'Accessories', 'accessories', '/images/cat_accessories.jpg', 4)
ON CONFLICT (id) DO NOTHING;

INSERT INTO products (id, slug, name, price, old_price, image, category_id, stock, sizes, featured, active) VALUES
  ('prod-dress', 'elegant-embroidered-dress', 'Elegant Embroidered Dress', 49.99, 69.99, '/images/prod_dress.jpg', 'cat-women', 25, 'S,M,L,XL', TRUE, TRUE),
  ('prod-polo', 'classic-polo-t-shirt', 'Classic Polo T-Shirt', 29.99, 39.99, '/images/prod_polo.jpg', 'cat-men', 40, 'S,M,L,XL', TRUE, TRUE),
  ('prod-maxi', 'floral-maxi-dress', 'Floral Maxi Dress', 44.99, 59.99, '/images/prod_maxi.jpg', 'cat-women', 30, 'S,M,L,XL', TRUE, TRUE)
ON CONFLICT (id) DO NOTHING;
