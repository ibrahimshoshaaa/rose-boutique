"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon, ProductCard, Star } from "@/components/site";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/db";

export default function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { add } = useCart();
  const sizes = product.sizes.split(",").map((s) => s.trim()).filter(Boolean);
  const [size, setSize] = useState(sizes[0] ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="overflow-hidden rounded-2xl">
          <Image
            src={product.image}
            alt={product.name}
            width={900}
            height={1100}
            className="aspect-[4/5] h-auto w-full object-cover"
          />
        </div>
        <div>
          {product.categoryName && (
            <p className="text-[10px] font-semibold tracking-wider text-maroon md:text-xs">
              — {product.categoryName} —
            </p>
          )}
          <h1 className="mt-1 font-display text-2xl font-bold leading-tight md:text-3xl">{product.name}</h1>
          <div className="mt-2 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} />
            ))}
            <span className="ml-1 text-xs text-neutral-500">Loved by our customers</span>
          </div>
          <p className="mt-3 text-xl font-bold text-maroon md:text-2xl">
            ${product.price.toFixed(2)}{" "}
            {product.oldPrice != null && (
              <span className="text-base font-normal text-neutral-400 line-through">
                ${product.oldPrice.toFixed(2)}
              </span>
            )}
          </p>
          {product.oldPrice != null && (
            <p className="mt-1 inline-block rounded-full bg-blush px-2.5 py-1 text-[11px] font-bold text-maroon">
              Save ${(product.oldPrice - product.price).toFixed(2)} ({Math.round((1 - product.price / product.oldPrice) * 100)}% OFF)
            </p>
          )}
          <p className="mt-4 text-sm leading-relaxed text-neutral-600">
            A beautiful piece from our latest collection — comfortable, stylish, and
            made to be worn every day. Free shipping on orders over $50, and easy
            returns within 14 days.
          </p>

          {sizes.length > 0 && (
            <div className="mt-5">
              <p className="text-xs font-semibold text-neutral-700">Size: <span className="text-maroon">{size}</span></p>
              <div className="mt-2 flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition md:text-sm ${
                      size === s
                        ? "border-maroon bg-maroon text-white"
                        : "border-blush bg-white text-neutral-700 hover:border-maroon"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-blush">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2.5 text-neutral-700 transition hover:text-maroon"
              >
                <Icon name="minus" className="h-4 w-4" />
              </button>
              <span className="w-8 text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                className="p-2.5 text-neutral-700 transition hover:text-maroon"
              >
                <Icon name="plus" className="h-4 w-4" />
              </button>
            </div>
            <span className="text-xs text-neutral-500">
              {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
            </span>
          </div>

          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={() => {
              add({
                productId: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                image: product.image,
                size,
              }, qty);
              setAdded(true);
              setTimeout(() => setAdded(false), 1500);
            }}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-maroon py-3.5 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:opacity-40 md:w-auto md:px-10"
          >
            <Icon name={added ? "check" : "cart"} className="h-5 w-5" />
            {added ? "Added to cart!" : "Add to Cart"}
          </button>

          <div className="mt-6 space-y-2 border-t border-blush pt-4 text-xs text-neutral-500 md:text-sm">
            <p className="flex items-center gap-2"><Icon name="truck" className="h-4 w-4 text-maroon" /> Free shipping on orders over $50</p>
            <p className="flex items-center gap-2"><Icon name="shield" className="h-4 w-4 text-maroon" /> Cash on delivery available</p>
            <p className="flex items-center gap-2"><Icon name="gift" className="h-4 w-4 text-maroon" /> Easy returns within 14 days</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-10 md:mt-16">
          <h2 className="text-center font-display text-xl font-bold md:text-2xl">You May Also Like</h2>
          <div className="mt-5 grid grid-cols-3 gap-2.5 md:mt-8 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
