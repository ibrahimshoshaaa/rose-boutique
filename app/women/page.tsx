import { Suspense } from "react";
import { SiteFooter, SiteHeader } from "@/components/site";
import { listProducts } from "@/lib/db";
import ShopClient from "../shop/ShopClient";

export const metadata = {
  title: "Women — Rose Boutique",
  description: "Shop women's fashion at Rose Boutique.",
};

async function WomenContent() {
  const products = await listProducts({ categorySlug: "women" });
  return (
    <ShopClient
      products={products}
      initialQuery=""
      initialCategory="women"
      title="Women's Collection"
      eyebrow="Women"
      hideFilters
    />
  );
}

export default function WomenPage() {
  return (
    <div className="min-h-screen bg-white font-body">
      <SiteHeader active="Women" />
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-10">
        <Suspense fallback={<p className="py-16 text-center text-sm text-neutral-500">Loading products…</p>}>
          <WomenContent />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
