"use client";

import { ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { cn } from "@/lib/utils";

export default function CartButton({ light = false }: { light?: boolean }) {
  const count = useCartStore((s) =>
    s.cart.reduce((sum, i) => sum + i.quantity, 0)
  );
  const openDrawer = useCartStore((s) => s.openDrawer);

  return (
    <button
      onClick={openDrawer}
      aria-label={`Open cart (${count} items)`}
      className={cn(
        "relative rounded-full border p-2.5 transition-colors duration-300",
        light
          ? "border-slate-900/10 text-slate-500 hover:border-cyan-500/50 hover:text-slate-900"
          : "border-white/10 text-white/70 hover:border-accent/50 hover:text-white"
      )}
    >
      <ShoppingBag className="h-4 w-4" />
      {count > 0 && (
        <span
          className={cn(
            "absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[10px] font-bold",
            light ? "bg-cyan-600 text-white" : "bg-accent text-black"
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}
