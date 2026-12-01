// Admin chrome: sidebar layout + login page. Same maroon/blush design system.

"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Icon, RoseMark } from "@/components/site";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: "diamond" },
  { label: "Products", href: "/admin/products", icon: "tag" },
  { label: "Categories", href: "/admin/categories", icon: "hanger" },
  { label: "Orders", href: "/admin/orders", icon: "cart" },
  { label: "Settings", href: "/admin/settings", icon: "shield" },
];

export function AdminShell({ children, title }: { children: ReactNode; title: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function logout() {
    setLoggingOut(true);
    await fetch("/api/admin/login", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-blush-light/50 font-body text-neutral-900">
      <header className="sticky top-0 z-40 border-b border-blush bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-3 md:px-4">
          <Link href="/admin" className="flex items-center gap-2 text-maroon">
            <RoseMark className="h-7 w-7" />
            <span className="font-display text-base font-bold leading-none md:text-lg">
              Rose Boutique <span className="text-xs font-medium text-neutral-400">· Admin</span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="rounded-full bg-blush px-3 py-1.5 text-xs font-semibold text-maroon transition hover:bg-blush/70"
            >
              View Store
            </Link>
            <button
              type="button"
              onClick={logout}
              disabled={loggingOut}
              className="rounded-full border border-blush px-3 py-1.5 text-xs font-semibold text-neutral-600 transition hover:text-maroon disabled:opacity-50"
            >
              Log out
            </button>
          </div>
        </div>
        <nav className="border-t border-blush/70">
          <div className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-3 py-2 md:px-4">
            {NAV.map((n) => {
              const active = pathname === n.href || (n.href !== "/admin" && pathname.startsWith(n.href));
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition md:text-sm ${
                    active ? "bg-maroon text-white" : "text-neutral-600 hover:bg-blush hover:text-maroon"
                  }`}
                >
                  <Icon name={n.icon} className="h-4 w-4" />
                  {n.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-8">
        <h1 className="font-display text-xl font-bold md:text-2xl">{title}</h1>
        <div className="mt-5">{children}</div>
      </main>
    </div>
  );
}

export function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(125,19,48,0.06)] md:p-5">
      <p className="text-[11px] font-semibold tracking-wide text-neutral-500 md:text-xs">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold text-maroon md:text-3xl">{value}</p>
      {sub && <p className="mt-1 text-[11px] text-neutral-400">{sub}</p>}
    </div>
  );
}
