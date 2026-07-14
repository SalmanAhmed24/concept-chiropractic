import type { Metadata } from "next";
import { notFound } from "next/navigation";
import NavLight from "@/components/v2/Nav";
import ProductViewLight from "@/components/v2/shop/ProductView";
import { getProduct, PRODUCTS } from "@/data/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Product not found — ALIGN Store" };
  return {
    title: `${product.name} — ALIGN Store (Light Edition)`,
    description: product.description,
  };
}

export default async function ProductPageLight({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  return (
    <main className="bg-[#f7f9fb] text-slate-900">
      <NavLight />
      <ProductViewLight product={product} />
    </main>
  );
}
