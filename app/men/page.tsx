import { Suspense } from "react";
import { SiteFooter, SiteHeader } from "@/components/site";
import { listProducts } from "@/lib/db";
import ShopClient from "../shop/ShopClient";

export const metadata = {
  title: "Men — Rose Boutique",
  description: "Shop men's fashion at Rose Boutique.",
};

async function MenContent() {
  const products = await listProducts({ categorySlug: "men" });
  return (
    <ShopClient
      products={products}
      initialQuery=""
      initialCategory="men"
      title="Men's Collection"
      eyebrow="Men"
      hideFilters
    />
  );
}

export default function MenPage() {
  return (
    <div className="min-h-screen bg-white font-body">
      <SiteHeader active="Men" />
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-10">
        <Suspense fallback={<p className="py-16 text-center text-sm text-neutral-500">Loading products…</p>}>
          <MenContent />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
