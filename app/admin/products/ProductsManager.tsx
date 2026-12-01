"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/site";
import { STORE_IMAGES, type Category, type Product } from "@/lib/db";

type FormState = {
  id: string;
  name: string;
  price: string;
  oldPrice: string;
  image: string;
  categoryId: string;
  stock: string;
  sizes: string;
  featured: boolean;
  active: boolean;
};

const EMPTY: FormState = {
  id: "",
  name: "",
  price: "",
  oldPrice: "",
  image: "/images/prod_dress.jpg",
  categoryId: "",
  stock: "10",
  sizes: "S,M,L,XL",
  featured: false,
  active: true,
};

export default function ProductsManager({
  initialProducts,
  categories,
}: {
  initialProducts: Product[];
  categories: Category[];
}) {
  const router = useRouter();
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState<FormState | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setBusy(true);
    setError(null);
    try {
      const payload = {
        id: form.id || undefined,
        name: form.name,
        price: Number(form.price),
        oldPrice: form.oldPrice ? Number(form.oldPrice) : null,
        image: form.image,
        categoryId: form.categoryId || null,
        stock: Number(form.stock),
        sizes: form.sizes,
        featured: form.featured,
        active: form.active,
      };
      const res = await fetch("/api/admin/products", {
        method: form.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Save failed.");
      setForm(null);
      router.refresh();
      const fresh = await fetch("/api/admin/products").then((r) => r.json());
      if (fresh.products) setProducts(fresh.products);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string, name: string) {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
    } else {
      const data = await res.json();
      alert(data.error ?? "Delete failed.");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-neutral-500 md:text-sm">
          {products.length} product{products.length === 1 ? "" : "s"} · changes go live on the store immediately
        </p>
        <button
          type="button"
          onClick={() => setForm(EMPTY)}
          className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-xs font-semibold text-white transition hover:bg-maroon-dark md:text-sm"
        >
          <Icon name="plus" className="h-4 w-4" /> Add Product
        </button>
      </div>

      {form && (
        <form onSubmit={save} className="mt-4 rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(125,19,48,0.06)] md:p-5">
          <h2 className="font-display text-base font-bold">{form.id ? "Edit Product" : "New Product"}</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <label className="text-xs font-semibold text-neutral-700">
              Name
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Elegant Embroidered Dress"
                className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon" />
            </label>
            <label className="text-xs font-semibold text-neutral-700">
              Category
              <select value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon">
                <option value="">No category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </label>
            <label className="text-xs font-semibold text-neutral-700">
              Price ($)
              <input required type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="49.99"
                className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon" />
            </label>
            <label className="text-xs font-semibold text-neutral-700">
              Old price ($) — optional
              <input type="number" min="0" step="0.01" value={form.oldPrice} onChange={(e) => setForm({ ...form, oldPrice: e.target.value })}
                placeholder="69.99"
                className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon" />
            </label>
            <label className="text-xs font-semibold text-neutral-700">
              Stock
              <input required type="number" min="0" step="1" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon" />
            </label>
            <label className="text-xs font-semibold text-neutral-700">
              Sizes (comma separated)
              <input value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })}
                placeholder="S,M,L,XL"
                className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon" />
            </label>
            <label className="text-xs font-semibold text-neutral-700 md:col-span-2">
              Photo
              <span className="mt-2 grid grid-cols-6 gap-2 md:grid-cols-12">
                {STORE_IMAGES.map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setForm({ ...form, image: src })}
                    className={`overflow-hidden rounded-lg border-2 ${form.image === src ? "border-maroon" : "border-transparent"}`}
                  >
                    <Image src={src} alt="" width={120} height={150} className="aspect-[4/5] h-auto w-full object-cover" />
                  </button>
                ))}
              </span>
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
              <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} className="h-4 w-4 accent-[#7d1330]" />
              Featured on homepage
            </label>
            <label className="flex items-center gap-2 text-xs font-semibold text-neutral-700">
              <input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} className="h-4 w-4 accent-[#7d1330]" />
              Visible on the store
            </label>
          </div>
          {error && <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">{error}</p>}
          <div className="mt-4 flex gap-2">
            <button type="submit" disabled={busy} className="rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:opacity-50">
              {busy ? "Saving…" : form.id ? "Save Changes" : "Add Product"}
            </button>
            <button type="button" onClick={() => setForm(null)} className="rounded-full bg-blush px-5 py-2.5 text-sm font-semibold text-maroon">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-4 space-y-2">
        {products.map((p) => (
          <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_2px_12px_rgba(125,19,48,0.06)]">
            <Image src={p.image} alt="" width={80} height={100} className="h-14 w-11 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold md:text-sm">{p.name}</p>
              <p className="mt-0.5 text-[11px] text-neutral-500">
                ${p.price.toFixed(2)}
                {p.oldPrice != null && <span className="line-through"> ${p.oldPrice.toFixed(2)}</span>}
                {" · "}{p.categoryName ?? "No category"} · Stock {p.stock}
                {!p.active && " · Hidden"}
                {p.featured && " · Featured"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setForm({
                id: p.id, name: p.name, price: String(p.price), oldPrice: p.oldPrice == null ? "" : String(p.oldPrice),
                image: p.image, categoryId: p.categoryId ?? "", stock: String(p.stock), sizes: p.sizes,
                featured: p.featured, active: p.active,
              })}
              className="shrink-0 rounded-full bg-blush px-3 py-1.5 text-xs font-semibold text-maroon transition hover:bg-blush/70"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => remove(p.id, p.name)}
              aria-label={`Delete ${p.name}`}
              className="shrink-0 rounded-full p-2 text-red-600 transition hover:bg-red-50"
            >
              <Icon name="trash" className="h-4 w-4" />
            </button>
          </div>
        ))}
        {products.length === 0 && (
          <p className="rounded-2xl bg-white p-8 text-center text-xs text-neutral-400">No products yet — add your first one above.</p>
        )}
      </div>
    </div>
  );
}
