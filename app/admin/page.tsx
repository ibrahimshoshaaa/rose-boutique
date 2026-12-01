export const instant = false;
import { redirect } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";
import { isAdmin } from "@/lib/admin";
import { getStats, listOrders, listProducts } from "@/lib/db";
import { AdminShell, StatCard } from "@/components/admin";

export const metadata = { title: "Dashboard — Rose Boutique Admin" };

export default async function AdminDashboard() {
  await connection();
  if (!(await isAdmin())) redirect("/admin/login");
  const [stats, orders, products] = await Promise.all([getStats(), listOrders(), listProducts({ activeOnly: false })]);
  const recent = orders.slice(0, 5);
  const lowStock = products.filter((p) => p.active && p.stock <= 5);

  return (
    <AdminShell title="Dashboard">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        <StatCard label="Revenue" value={`$${stats.revenue.toFixed(0)}`} sub="Excluding cancelled orders" />
        <StatCard label="Orders" value={String(stats.ordersCount)} sub={`${stats.pendingCount} pending`} />
        <StatCard label="Active Products" value={String(stats.productsCount)} sub={`${products.length} total`} />
        <StatCard label="Low Stock" value={String(stats.lowStockCount)} sub="5 or fewer left" />
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(125,19,48,0.06)] md:p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold">Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs font-semibold text-maroon underline">View all</Link>
          </div>
          {recent.length === 0 ? (
            <p className="py-6 text-center text-xs text-neutral-400">No orders yet. Orders placed on the store will appear here.</p>
          ) : (
            <ul className="mt-3 divide-y divide-blush">
              {recent.map((o) => (
                <li key={o.id} className="flex items-center justify-between gap-2 py-2.5 text-xs md:text-sm">
                  <span className="font-bold">{o.code}</span>
                  <span className="truncate text-neutral-500">{o.customerName}</span>
                  <span className="rounded-full bg-blush px-2 py-0.5 text-[11px] font-semibold text-maroon">{o.status}</span>
                  <span className="font-bold">${o.total.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(125,19,48,0.06)] md:p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold">Low Stock</h2>
            <Link href="/admin/products" className="text-xs font-semibold text-maroon underline">Manage products</Link>
          </div>
          {lowStock.length === 0 ? (
            <p className="py-6 text-center text-xs text-neutral-400">All products are well stocked.</p>
          ) : (
            <ul className="mt-3 divide-y divide-blush">
              {lowStock.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-2 py-2.5 text-xs md:text-sm">
                  <span className="truncate font-medium">{p.name}</span>
                  <span className="font-bold text-red-600">{p.stock} left</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
