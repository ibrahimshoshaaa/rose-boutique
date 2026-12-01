"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RoseMark } from "@/components/site";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Login failed.");
      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-blush-light/50 px-4 font-body">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-[0_2px_16px_rgba(125,19,48,0.08)]">
        <div className="flex items-center gap-2 text-maroon">
          <RoseMark className="h-9 w-9" />
          <span className="font-display text-xl font-bold">Rose Boutique</span>
        </div>
        <h1 className="mt-5 font-display text-lg font-bold">Admin Login</h1>
        <p className="mt-1 text-xs text-neutral-500">Enter the admin password to manage the store.</p>
        <label htmlFor="admin-password" className="mt-4 block text-xs font-semibold text-neutral-700">
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoFocus
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="mt-1 w-full rounded-xl border border-blush bg-blush-light px-4 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-maroon"
        />
        {error && (
          <p className="mt-3 rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">{error}</p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="mt-4 w-full rounded-full bg-maroon py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark disabled:opacity-50"
        >
          {busy ? "Signing in…" : "Sign In"}
        </button>
      </form>
    </div>
  );
}
