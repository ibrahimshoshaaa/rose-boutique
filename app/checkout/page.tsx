"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon, SectionHead, SiteFooter, SiteHeader } from "@/components/site";
import { useCart } from "@/lib/cart";

const FREE_SHIPPING_OVER = 50;
const SHIPPING_FEE = 5;

export default function CheckoutPage() {
  const { lines, subtotal, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<{ code: string; total: number } | null>(null);

  const shipping = subtotal >= FREE_SHIPPING_OVER || subtotal === 0 ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  async function placeOrder(e: React.FormEvent) {
    e.preventDefault();
    if (lines.length === 0) return;
    setPlacing(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name,
          phone,
          address,
          items: lines.map((l) => ({
            productId: l.productId,
            name: l.name,
            price: l.price,
            qty: l.qty,
            image: l.image,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Could not place your order.");
      setOrder({ code: data.code, total: data.total });
      clear();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place your order.");
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="min-h-screen bg-white font-body">
      <SiteHeader active="Shop" />
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-10">
        <SectionHead eyebrow="Almost Done" title="Checkout" />
        {order ? (
          <div className="mx-auto max-w-md py-10 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush text-maroon">
              <Icon name="check" className="h-8 w-8" />
            </span>
            <h2 className="mt-4 font-display text-xl font-bold md:text-2xl">Thank you! Your order is placed.</h2>
            <p className="mt-2 text-sm text-neutral-500">
              Cash on delivery. We will call you to confirm your order.
            </p>
            <p className="mt-4 text-xs font-semibold text-neutral-500">Your order code</p>
            <p className="mt-1 font-display text-3xl font-bold tracking-wider text-maroon">{order.code}</p>
            <p className="mt-2 text-sm font-semibold">Total: ${order.total.toFixed(2)}</p>
            <p className="mt-1 text-xs text-neutral-400">Keep this code — you can track your order with it.</p>
            <div className="mt-6 flex justify-center gap-3">
              <Link
                href={`/track?code=${order.code}`}
                className="rounded-full bg-maroon px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
              >
                Track Order
              </Link>
              <Link
                href="/shop"
                className="rounded-full bg-blush px-5 py-2.5 text-sm font-semibold text-maroon transition hover:bg-blush/70"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : lines.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-sm text-neutral-500">Your cart is empty — nothing to check out.</p>
            <Link
              href="/shop"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark"
            >
              Start Shopping <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        ) : (
          <form onSubmit={placeOrder} className="mt-6 grid gap-6 md:mt-8 md:grid-cols-3 md:gap-10">
            <div className="space-y-3 md:col-span-2">
              <div className="rounded-2xl border border-blush p-4 md:p-6">
                <h2 className="font-display text-base font-bold md:text-lg">Delivery Details</h2>
                <div className="mt-4 space-y-3">
                  <div>
                    <label htmlFor="co-name" className="text-xs font-semibold text-neutral-700">Full name</label>
                    <input
                      id="co-name" required value={name} onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Smith"
                      className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-4 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-maroon"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-phone" className="text-xs font-semibold text-neutral-700">Phone number</label>
                    <input
                      id="co-phone" required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 555 123 4567"
                      className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-4 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-maroon"
                    />
                  </div>
                  <div>
                    <label htmlFor="co-address" className="text-xs font-semibold text-neutral-700">Delivery address</label>
                    <textarea
                      id="co-address" required rows={3} value={address} onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street, building, apartment, city"
                      className="mt-1 w-full resize-none rounded-xl border border-blush bg-blush-light px-4 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-maroon"
                    />
                  </div>
                </div>
              </div>
              <p className="flex items-center gap-2 text-xs text-neutral-500">
                <Icon name="shield" className="h-4 w-4 text-maroon" />
                Cash on delivery — you pay when your order arrives.
              </p>
              {error && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-700">{error}</p>
              )}
            </div>
            <div className="h-fit rounded-2xl bg-blush-light p-4 md:p-6">
              <h2 className="font-display text-base font-bold md:text-lg">Your Order</h2>
              <div className="mt-3 space-y-2">
                {lines.map((l) => (
                  <div key={`${l.productId}-${l.size ?? ""}`} className="flex items-center gap-2 text-xs md:text-sm">
                    <Image src={l.image} alt="" width={48} height={60} className="h-10 w-8 rounded-lg object-cover" />
                    <span className="min-w-0 flex-1 truncate">{l.name} × {l.qty}</span>
                    <span className="font-semibold">${(l.price * l.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 space-y-2 border-t border-blush pt-3 text-xs md:text-sm">
                <p className="flex justify-between"><span className="text-neutral-500">Subtotal</span><span className="font-semibold">${subtotal.toFixed(2)}</span></p>
                <p className="flex justify-between"><span className="text-neutral-500">Shipping</span><span className="font-semibold">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></p>
                <p className="flex justify-between text-sm font-bold md:text-base"><span>Total</span><span className="text-maroon">${total.toFixed(2)}</span></p>
              </div>
              <button
                type="submit"
                disabled={placing}
                className="mt-5 w-full rounded-full bg-maroon py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:opacity-50"
              >
                {placing ? "Placing your order…" : `Place Order — $${total.toFixed(2)}`}
              </button>
            </div>
          </form>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
