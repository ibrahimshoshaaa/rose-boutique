"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon, SectionHead, SiteFooter, SiteHeader } from "@/components/site";
import { useCart } from "@/lib/cart";

const FREE_SHIPPING_OVER = 50;
const SHIPPING_FEE = 5;

export default function CartPage() {
  const { lines, count, subtotal, setQty, remove, clear } = useCart();
  const shipping = subtotal >= FREE_SHIPPING_OVER || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-white font-body">
      <SiteHeader active="Shop" />
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-10">
        <SectionHead eyebrow="Your Bag" title="Shopping Cart" />
        {lines.length === 0 ? (
          <div className="py-16 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush text-maroon">
              <Icon name="cart" className="h-8 w-8" />
            </span>
            <p className="mt-4 text-sm text-neutral-500">Your cart is empty.</p>
            <Link
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              Start Shopping <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-3 md:gap-10">
            <div className="space-y-3 md:col-span-2">
              {lines.map((l) => (
                <div key={`${l.productId}-${l.size ?? ""}`} className="flex gap-3 rounded-2xl border border-blush p-3">
                  <Link href={`/product/${l.slug}`} className="shrink-0 overflow-hidden rounded-xl">
                    <Image src={l.image} alt={l.name} width={120} height={150} className="h-20 w-16 object-cover md:h-24 md:w-20" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/product/${l.slug}`} className="text-xs font-bold leading-snug transition hover:text-maroon md:text-sm">
                      {l.name}
                    </Link>
                    {l.size && <p className="mt-0.5 text-[11px] text-neutral-500">Size: {l.size}</p>}
                    <p className="mt-1 text-xs font-bold text-maroon md:text-sm">${l.price.toFixed(2)}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center rounded-full border border-blush">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => setQty(l.productId, l.size, l.qty - 1)}
                          className="p-1.5 text-neutral-700 transition hover:text-maroon"
                        >
                          <Icon name="minus" className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold">{l.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => setQty(l.productId, l.size, l.qty + 1)}
                          className="p-1.5 text-neutral-700 transition hover:text-maroon"
                        >
                          <Icon name="plus" className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${l.name}`}
                        onClick={() => remove(l.productId, l.size)}
                        className="flex items-center gap-1 text-[11px] font-medium text-red-600 transition hover:text-red-800"
                      >
                        <Icon name="trash" className="h-4 w-4" /> Remove
                      </button>
                    </div>
                  </div>
                  <p className="shrink-0 text-xs font-bold md:text-sm">${(l.price * l.qty).toFixed(2)}</p>
                </div>
              ))}
              <button
                type="button"
                onClick={clear}
                className="text-xs font-medium text-neutral-500 underline transition hover:text-maroon"
              >
                Clear cart
              </button>
            </div>

            <div className="h-fit rounded-2xl bg-blush-light p-4 md:p-6">
              <h2 className="font-display text-base font-bold md:text-lg">Order Summary</h2>
              <div className="mt-4 space-y-2 text-xs md:text-sm">
                <p className="flex justify-between"><span className="text-neutral-500">Items ({count})</span><span className="font-semibold">${subtotal.toFixed(2)}</span></p>
                <p className="flex justify-between">
                  <span className="text-neutral-500">Shipping</span>
                  <span className="font-semibold">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                </p>
                {shipping > 0 && (
                  <p className="text-[11px] text-neutral-400">
                    Add ${(FREE_SHIPPING_OVER - subtotal).toFixed(2)} more for free shipping.
                  </p>
                )}
                <p className="flex justify-between border-t border-blush pt-2 text-sm font-bold md:text-base">
                  <span>Total</span><span className="text-maroon">${total.toFixed(2)}</span>
                </p>
              </div>
              <Link
                href="/checkout"
                className="mt-5 flex items-center justify-center gap-2 rounded-full bg-maroon py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark"
              >
                Checkout <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link
                href="/shop"
                className="mt-2 block text-center text-xs font-medium text-maroon underline"
              >
                Continue shopping
              </Link>
            </div>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
