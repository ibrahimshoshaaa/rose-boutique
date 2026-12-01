"use client";

import { useState } from "react";
import { DEFAULT_SETTINGS } from "@/lib/db";

export default function SettingsForm({ initial }: { initial: typeof DEFAULT_SETTINGS }) {
  const [values, setValues] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setSaved(false);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Save failed.");
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="max-w-lg rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(125,19,48,0.06)] md:p-5">
      <div className="space-y-3">
        <label className="block text-xs font-semibold text-neutral-700">
          Announcement bar text (shown at the top of the store)
          <input
            value={values.announcement}
            onChange={(e) => setValues({ ...values, announcement: e.target.value })}
            className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon"
          />
        </label>
        <label className="block text-xs font-semibold text-neutral-700">
          Free shipping over ($)
          <input
            type="number" min="0" step="0.01" required
            value={values.freeShippingOver}
            onChange={(e) => setValues({ ...values, freeShippingOver: e.target.value })}
            className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon"
          />
        </label>
        <label className="block text-xs font-semibold text-neutral-700">
          Shipping fee ($) — charged when the order is below the free-shipping amount
          <input
            type="number" min="0" step="0.01" required
            value={values.shippingFee}
            onChange={(e) => setValues({ ...values, shippingFee: e.target.value })}
            className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-3 py-2 text-sm font-normal outline-none focus:border-maroon"
          />
        </label>
      </div>
      {error && <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">{error}</p>}
      {saved && <p className="mt-3 rounded-xl bg-green-50 px-4 py-2.5 text-xs font-medium text-green-700">Settings saved.</p>}
      <button
        type="submit"
        disabled={busy}
        className="mt-4 rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:opacity-50"
      >
        {busy ? "Saving…" : "Save Settings"}
      </button>
    </form>
  );
}
