import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site";
import { getProductBySlug, listProducts } from "@/lib/db";
import ProductDetail from "./ProductDetail";

export async function generateStaticParams() {
  const products = await listProducts({ activeOnly: false });
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return {
    title: product ? `${product.name} — Rose Boutique` : "Product — Rose Boutique",
    description: product ? `Shop ${product.name} at Rose Boutique.` : "Rose Boutique product.",
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = (await listProducts({ categorySlug: product.categorySlug ?? undefined })).filter(
    (p) => p.slug !== slug,
  ).slice(0, 3);
  return (
    <div className="min-h-screen bg-white font-body">
      <SiteHeader active="Shop" />
      <main className="mx-auto max-w-6xl px-3 py-6 md:px-4 md:py-10">
        <ProductDetail product={product} related={related} />
      </main>
      <SiteFooter />
    </div>
  );
}
