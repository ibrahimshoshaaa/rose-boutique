export const instant = false;
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAdmin } from "@/lib/admin";
import { listCategories, listProducts } from "@/lib/db";
import { AdminShell } from "@/components/admin";
import ProductsManager from "./ProductsManager";

export const metadata = { title: "Products — Rose Boutique Admin" };

export default async function AdminProductsPage() {
  await connection();
  if (!(await isAdmin())) redirect("/admin/login");
  const [products, categories] = await Promise.all([
    listProducts({ activeOnly: false }),
    listCategories(),
  ]);
  return (
    <AdminShell title="Products">
      <ProductsManager initialProducts={products} categories={categories} />
    </AdminShell>
  );
}
