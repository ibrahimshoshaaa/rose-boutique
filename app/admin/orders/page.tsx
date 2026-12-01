export const instant = false;
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAdmin } from "@/lib/admin";
import { listOrders } from "@/lib/db";
import { AdminShell } from "@/components/admin";
import OrdersManager from "./OrdersManager";

export const metadata = { title: "Orders — Rose Boutique Admin" };

export default async function AdminOrdersPage() {
  await connection();
  if (!(await isAdmin())) redirect("/admin/login");
  const orders = await listOrders();
  return (
    <AdminShell title="Orders">
      <OrdersManager initialOrders={orders} />
    </AdminShell>
  );
}
