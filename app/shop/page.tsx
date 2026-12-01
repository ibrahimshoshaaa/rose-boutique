import { Suspense } from "react";
import { SiteFooter, SiteHeader } from "@/components/site";
import { listCategories, listProducts } from "@/lib/db";
import ShopClient from "./ShopClient";

export const metadata = {
  title: "Shop — Rose Boutique",
  description: "Shop all women's & men's fashion at Rose Boutique.",
};

async function ShopContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([listProducts({}), listCategories()]);
  return (
    <ShopClient
      products={products}
      categories={categories}
      initialQuery={params.q ?? ""}
      initialCategory={params.category ?? "all"}
    />
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  return (
    <div className="min-h-screen bg-white font-body">
      <SiteHeader active="Shop" />
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-10">
        <Suspense fallback={<p className="py-16 text-center text-sm text-neutral-500">Loading products…</p>}>
          <ShopContent searchParams={searchParams} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
