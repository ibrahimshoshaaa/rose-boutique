"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Icon, SectionHead, SiteFooter, SiteHeader } from "@/components/site";

type TrackedOrder = {
  code: string;
  customerName: string;
  subtotal: number;
  shipping: number;
  total: number;
  status: string;
  createdAt: string;
  items: { name: string; price: number; qty: number; image: string }[];
};

const STATUS_LABEL: Record<string, string> = {
  pending: "Pending — we will call you to confirm",
  confirmed: "Confirmed — being prepared",
  delivered: "Delivered — thank you!",
  cancelled: "Cancelled",
};

function TrackForm() {
  const params = useSearchParams();
  const [code, setCode] = useState(params.get("code") ?? "");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function lookup(c: string) {
    const clean = c.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);
    setError(null);
    setOrder(null);
    try {
      const res = await fetch(`/api/orders?code=${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Order not found.");
      setOrder(data.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Order not found.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const initial = params.get("code");
    if (initial) lookup(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-lg">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          lookup(code);
        }}
        className="mt-6 flex gap-2"
      >
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="R-XXXX"
          aria-label="Order code"
          className="w-full rounded-full border border-blush bg-blush-light px-4 py-3 text-center text-sm font-bold tracking-widest outline-none placeholder:text-neutral-400 focus:border-maroon"
        />
        <button
          type="submit"
          disabled={loading}
          className="shrink-0 rounded-full bg-maroon px-5 py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:opacity-50"
        >
          {loading ? "…" : "Track"}
        </button>
      </form>

      {error && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-center text-xs font-medium text-red-700">{error}</p>
      )}

      {order && (
        <div className="mt-6 rounded-2xl border border-blush p-4 md:p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-neutral-500">Order {order.code}</p>
              <p className="mt-1 text-sm font-bold text-maroon">
                {STATUS_LABEL[order.status] ?? order.status}
              </p>
              <p className="mt-1 text-[11px] text-neutral-400">
                Placed {new Date(order.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })} · {order.customerName}
              </p>
            </div>
            <span className="rounded-full bg-blush px-3 py-1 text-[11px] font-bold text-maroon">
              ${order.total.toFixed(2)}
            </span>
          </div>
          <div className="mt-4 space-y-2 border-t border-blush pt-3">
            {order.items.map((it, i) => (
              <div key={i} className="flex items-center gap-2 text-xs md:text-sm">
                <Image src={it.image} alt="" width={48} height={60} className="h-10 w-8 rounded-lg object-cover" />
                <span className="min-w-0 flex-1 truncate">{it.name} × {it.qty}</span>
                <span className="font-semibold">${(it.price * it.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-1 border-t border-blush pt-3 text-xs text-neutral-500">
            <p className="flex justify-between"><span>Subtotal</span><span>${order.subtotal.toFixed(2)}</span></p>
            <p className="flex justify-between"><span>Shipping</span><span>{order.shipping === 0 ? "FREE" : `$${order.shipping.toFixed(2)}`}</span></p>
            <p className="flex justify-between text-sm font-bold text-neutral-900"><span>Total</span><span>${order.total.toFixed(2)}</span></p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function TrackPage() {
  return (
    <div className="min-h-screen bg-white font-body">
      <SiteHeader active="Shop" />
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-10">
        <SectionHead eyebrow="Where Is My Order?" title="Track Your Order" />
        <p className="mx-auto mt-3 max-w-md text-center text-xs leading-relaxed text-neutral-500 md:text-sm">
          Enter the order code you received after checkout (for example R-AB12).
        </p>
        <Suspense fallback={<p className="py-10 text-center text-sm text-neutral-500">Loading…</p>}>
          <TrackForm />
        </Suspense>
        <p className="mt-6 text-center">
          <a href="/shop" className="inline-flex items-center gap-1 text-xs font-medium text-maroon underline">
            <Icon name="arrow" className="h-3.5 w-3.5 rotate-180" /> Back to shopping
          </a>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
