"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice, type Product } from "@/data/products";
import MagneticBuyButton from "@/components/shop/MagneticBuyButton";

export default function ProductCardLight({ product }: { product: Product }) {
  const addToCart = useCartStore((s) => s.addToCart);
  const openDrawer = useCartStore((s) => s.openDrawer);

  function quickAdd() {
    addToCart(product);
    openDrawer();
  }

  return (
    <article className="product-card group relative overflow-hidden rounded-3xl border border-slate-900/10 bg-white/70 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.25)] backdrop-blur-xl transition-all duration-500 ease-out hover:border-cyan-500/50 hover:shadow-[0_30px_80px_-25px_rgba(8,145,178,0.4)]">
      {/* Whole card navigates to the product page */}
      <Link
        href={`/v2/shop/${product.id}`}
        aria-label={product.name}
        className="absolute inset-0 z-10"
      />

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent" />

        {/* Magnetic quick add — surfaces on hover */}
        <div className="absolute bottom-3 right-3 z-20 translate-y-3 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <MagneticBuyButton
            onClick={quickAdd}
            aria-label={`Quick add ${product.name} to cart`}
            className="bg-cyan-600 px-5 py-2.5 text-xs text-white hover:shadow-[0_0_40px_-8px_rgba(8,145,178,0.7)]"
            fieldClassName="p-2"
          >
            <Plus className="h-3.5 w-3.5" /> Quick Add
          </MagneticBuyButton>
        </div>
      </div>

      {/* Copy */}
      <div className="p-6 md:p-7">
        <p className="mb-1 text-[11px] uppercase tracking-[0.25em] text-slate-400">
          {product.tagline}
        </p>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-bold tracking-tighter text-slate-900 md:text-2xl">
            {product.name}
          </h3>
          <span className="shrink-0 text-lg font-medium text-cyan-600">
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </article>
  );
}
