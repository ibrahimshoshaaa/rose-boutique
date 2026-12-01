"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/site";
import { STORE_IMAGES, type Category } from "@/lib/db";

type FormState = { id: string; name: string; image: string; sortOrder: string };
const EMPTY: FormState = { id: "", name: "", image: "/images/cat_fashion.jpg", sortOrder: "0" };

export default function CategoriesManager({ initialCategories }: { initialCategories: Category[] }) {
  const router = useRouter();
  const [categories, setCategories] = useState(initialCategories);
  const [form, setForm] = useState<FormState | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!form) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/categories", {
        method: form.id ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: form.id || undefined, name: form.name, image: form.image, sortOrder: Number(form.sortOrder) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Save failed.");
      setForm(null);
      router.refresh();
      const fresh = await fetch("/api/admin/categories").then((r) => r.json());
      if (fresh.categories) setCategories(fresh.categories);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string, name: string) {
    if (!confirm(`Delete the "${name}" category? Its products will keep working with no category.`)) return;
    const res = await fetch(`/api/admin/categories?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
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
          {categories.length} categor{categories.length === 1 ? "y" : "ies"} · shown on the shop page and navigation
        </p>
        <button
          type="button"
          onClick={() => setForm(EMPTY)}
          className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-xs font-semibold text-white transition hover:bg-maroon-dark md:text-sm"
        >
          <Icon name="plus" className="h-4 w-4" /> Add Category
        </button>
      </div>

      {form && (
        <form onSubmit={save} className="mt-4 rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(125,19,48,0.06)] md:p-5">
          <h2 className="font-display text-base font-bold">{form.id ? "Edit Category" : "New Category"}</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <label className="text-xs font-semibold text-neutral-700">
              Name
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Women"
                className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon" />
            </label>
            <label className="text-xs font-semibold text-neutral-700">
              Order (sort)
              <input type="number" step="1" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })}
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
          </div>
          {error && <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">{error}</p>}
          <div className="mt-4 flex gap-2">
            <button type="submit" disabled={busy} className="rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:opacity-50">
              {busy ? "Saving…" : form.id ? "Save Changes" : "Add Category"}
            </button>
            <button type="button" onClick={() => setForm(null)} className="rounded-full bg-blush px-5 py-2.5 text-sm font-semibold text-maroon">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {categories.map((c) => (
          <div key={c.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_2px_12px_rgba(125,19,48,0.06)]">
            <Image src={c.image} alt="" width={120} height={150} className="h-14 w-11 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold md:text-sm">{c.name}</p>
              <p className="mt-0.5 text-[11px] text-neutral-500">/{c.slug} · order {c.sortOrder}</p>
            </div>
            <button
              type="button"
              onClick={() => setForm({ id: c.id, name: c.name, image: c.image, sortOrder: String(c.sortOrder) })}
              className="shrink-0 rounded-full bg-blush px-3 py-1.5 text-xs font-semibold text-maroon transition hover:bg-blush/70"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => remove(c.id, c.name)}
              aria-label={`Delete ${c.name}`}
              className="shrink-0 rounded-full p-2 text-red-600 transition hover:bg-red-50"
            >
              <Icon name="trash" className="h-4 w-4" />
            </button>
          </div>
        ))}
        {categories.length === 0 && (
          <p className="rounded-2xl bg-white p-8 text-center text-xs text-neutral-400 md:col-span-2">No categories yet — add your first one above.</p>
        )}
      </div>
    </div>
  );
}
