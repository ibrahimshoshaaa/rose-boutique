export const instant = false;
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isAdmin } from "@/lib/admin";
import { listCategories } from "@/lib/db";
import { AdminShell } from "@/components/admin";
import CategoriesManager from "./CategoriesManager";

export const metadata = { title: "Categories — Rose Boutique Admin" };

export default async function AdminCategoriesPage() {
  await connection();
  if (!(await isAdmin())) redirect("/admin/login");
  const categories = await listCategories();
  return (
    <AdminShell title="Categories">
      <CategoriesManager initialCategories={categories} />
    </AdminShell>
  );
}
