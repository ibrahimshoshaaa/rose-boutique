"use client";

import { useMemo, useState } from "react";
import { ProductCard, SectionHead } from "@/components/site";
import type { Category, Product } from "@/lib/db";

export default function ShopClient({
  products,
  categories = [],
  initialQuery,
  initialCategory,
  title = "Our Collection",
  eyebrow = "Shop All",
  hideFilters = false,
}: {
  products: Product[];
  categories?: Category[];
  initialQuery: string;
  initialCategory: string;
  title?: string;
  eyebrow?: string;
  hideFilters?: boolean;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.categorySlug !== category) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, query, category]);

  return (
    <>
      <SectionHead eyebrow={eyebrow} title={title} />
      <div className="mt-5 flex flex-col items-stretch gap-3 md:mt-6 md:flex-row md:items-center md:justify-between">
        {!hideFilters && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategory("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition md:px-4 md:text-sm ${
                category === "all" ? "bg-maroon text-white" : "bg-blush text-maroon hover:bg-blush/70"
              }`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.slug)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition md:px-4 md:text-sm ${
                  category === c.slug ? "bg-maroon text-white" : "bg-blush text-maroon hover:bg-blush/70"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        )}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products…"
          aria-label="Search products"
          className="w-full rounded-full border border-blush bg-blush-light px-4 py-2 text-xs outline-none placeholder:text-neutral-400 focus:border-maroon md:w-64 md:text-sm"
        />
      </div>
      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-neutral-500">
          No products match your search. Try another word or category.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-3 gap-2.5 md:mt-8 md:gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
      <p className="mt-6 text-center text-xs text-neutral-400">
        {filtered.length} product{filtered.length === 1 ? "" : "s"} · Free shipping on orders over $50
      </p>
    </>
  );
}
