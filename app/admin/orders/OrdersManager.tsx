"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { AdminOrder } from "@/lib/db";

const STATUSES = ["pending", "confirmed", "delivered", "cancelled"] as const;

export default function OrdersManager({ initialOrders }: { initialOrders: AdminOrder[] }) {
  const router = useRouter();
  const [orders, setOrders] = useState(initialOrders);

  async function setStatus(id: string, status: string) {
    const prev = orders;
    setOrders((os) => os.map((o) => (o.id === id ? { ...o, status } : o)));
    const res = await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (!res.ok) {
      setOrders(prev);
      const data = await res.json();
      alert(data.error ?? "Update failed.");
    } else {
      router.refresh();
    }
  }

  if (orders.length === 0) {
    return <p className="rounded-2xl bg-white p-8 text-center text-xs text-neutral-400">No orders yet. Orders placed on the store will appear here.</p>;
  }

  return (
    <div className="space-y-2">
      {orders.map((o) => (
        <div key={o.id} className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(125,19,48,0.06)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-display text-base font-bold">{o.code}</p>
            <p className="text-xs font-bold text-maroon">${o.total.toFixed(2)}</p>
          </div>
          <p className="mt-1 text-xs text-neutral-500">
            {o.customerName} · {o.phone} · {o.itemCount} item{o.itemCount === 1 ? "" : "s"} ·{" "}
            {new Date(o.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}
          </p>
          <p className="mt-1 truncate text-xs text-neutral-400">{o.address}</p>
          <div className="mt-3 flex items-center gap-2">
            <label htmlFor={`status-${o.id}`} className="text-xs font-semibold text-neutral-600">Status</label>
            <select
              id={`status-${o.id}`}
              value={o.status}
              onChange={(e) => setStatus(o.id, e.target.value)}
              className="rounded-full border border-blush bg-blush-light px-3 py-1.5 text-xs font-semibold outline-none focus:border-maroon"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>
      ))}
    </div>
  );
}
