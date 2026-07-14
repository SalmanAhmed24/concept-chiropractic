"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { X, Plus, Minus, Trash2, ShoppingBag, Loader2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { formatPrice } from "@/data/products";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

export default function CartDrawer() {
  const scope = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  // Light styling on the /v2 (light edition) routes; dark everywhere else
  const light = pathname === "/v2" || pathname.startsWith("/v2/");

  const cart = useCartStore((s) => s.cart);
  const isOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeFromCart = useCartStore((s) => s.removeFromCart);
  const total = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Slide the panel and fade the veil whenever open state flips
  useGSAP(
    () => {
      if (isOpen) {
        gsap.set(scope.current, { pointerEvents: "auto" });
        gsap.to(".cart-veil", { autoAlpha: 1, duration: 0.4, ease: "power2.out" });
        gsap.to(".cart-panel", {
          x: 0,
          xPercent: 0,
          duration: 0.7,
          ease: "expo.out",
        });
      } else {
        gsap.set(scope.current, { pointerEvents: "none" });
        gsap.to(".cart-veil", { autoAlpha: 0, duration: 0.4, ease: "power2.in" });
        gsap.to(".cart-panel", {
          x: 0,
          xPercent: 105,
          duration: 0.55,
          ease: "expo.in",
        });
      }
    },
    { scope, dependencies: [isOpen] }
  );

  async function handleCheckout() {
    setCheckingOut(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((i) => ({ id: i.product.id, quantity: i.quantity })),
          returnPath: light ? "/v2/shop" : "/shop",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Checkout could not be started.");
      }
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Checkout failed.");
      setCheckingOut(false);
    }
  }

  const mutedText = light ? "text-slate-500" : "text-white/50";
  const faintText = light ? "text-slate-400" : "text-white/30";
  const strongText = light ? "text-slate-900" : "text-white";
  const hairline = light ? "border-slate-900/10" : "border-white/10";
  const accentText = light ? "text-cyan-600" : "text-accent";

  return (
    <div
      ref={scope}
      className="pointer-events-none fixed inset-0 z-[80]"
      aria-hidden={!isOpen}
    >
      {/* Dim veil */}
      <button
        aria-label="Close cart"
        onClick={closeDrawer}
        className={cn(
          "cart-veil invisible absolute inset-0 opacity-0 backdrop-blur-sm",
          light ? "bg-slate-900/30" : "bg-black/60"
        )}
      />

      {/* Glass panel */}
      <aside
        className={cn(
          "cart-panel absolute right-0 top-0 flex h-full w-full max-w-md translate-x-[105%] flex-col border-l shadow-2xl backdrop-blur-2xl",
          light ? "border-slate-900/10 bg-white/80" : "border-white/10 bg-black/40"
        )}
      >
        <header
          className={cn("flex items-center justify-between border-b px-7 py-6", hairline)}
        >
          <h2
            className={cn(
              "flex items-center gap-3 font-display text-xl font-bold tracking-tighter",
              strongText
            )}
          >
            <ShoppingBag className={cn("h-5 w-5", accentText)} />
            Your Cart
          </h2>
          <button
            onClick={closeDrawer}
            aria-label="Close cart"
            className={cn(
              "rounded-full border p-2 transition-colors",
              light
                ? "border-slate-900/10 text-slate-500 hover:border-cyan-500/50 hover:text-slate-900"
                : "border-white/10 text-white/60 hover:border-accent/50 hover:text-white"
            )}
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        {/* Items — scrolls independently of the page (Lenis stays hands-off) */}
        <div data-lenis-prevent className="flex-1 overflow-y-auto px-7 py-6">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <ShoppingBag className={cn("h-10 w-10", light ? "text-slate-300" : "text-white/20")} />
              <p className={mutedText}>Your cart is empty.</p>
              <p className={cn("max-w-[220px] text-xs leading-relaxed", faintText)}>
                Recovery-grade gear and clinical formulas await in the shop.
              </p>
            </div>
          ) : (
            <ul className="space-y-6">
              {cart.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4">
                  <div
                    className={cn(
                      "relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border",
                      hairline
                    )}
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                    <div className="flex items-start justify-between gap-3">
                      <p className={cn("truncate text-sm font-semibold", strongText)}>
                        {product.name}
                      </p>
                      <button
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className={cn(
                          "transition-colors hover:text-red-400",
                          light ? "text-slate-300" : "text-white/30"
                        )}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div
                        className={cn(
                          "flex items-center gap-3 rounded-full border px-2.5 py-1",
                          hairline
                        )}
                      >
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Decrease quantity"
                          className={cn(
                            "transition-colors",
                            light
                              ? "text-slate-500 hover:text-cyan-600"
                              : "text-white/60 hover:text-accent"
                          )}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className={cn("w-4 text-center text-sm", strongText)}>
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label="Increase quantity"
                          className={cn(
                            "transition-colors",
                            light
                              ? "text-slate-500 hover:text-cyan-600"
                              : "text-white/60 hover:text-accent"
                          )}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className={cn("text-sm font-medium", accentText)}>
                        {formatPrice(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Sticky checkout footer */}
        <footer className={cn("border-t px-7 py-6", hairline)}>
          <div className="mb-5 flex items-baseline justify-between">
            <span className={cn("text-xs uppercase tracking-[0.25em]", faintText)}>
              Total
            </span>
            <span
              className={cn(
                "font-display text-3xl font-bold tracking-tighter",
                strongText
              )}
            >
              {formatPrice(total)}
            </span>
          </div>
          {error && (
            <p
              className={cn(
                "mb-4 rounded-xl border px-4 py-3 text-xs leading-relaxed",
                light
                  ? "border-red-500/30 bg-red-500/10 text-red-600"
                  : "border-red-400/30 bg-red-400/10 text-red-300"
              )}
            >
              {error}
            </p>
          )}
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0 || checkingOut}
            className={cn(
              "w-full rounded-full py-5 font-display text-lg font-bold tracking-tighter transition-all duration-300 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none",
              light
                ? "bg-cyan-600 text-white shadow-[0_15px_50px_-15px_rgba(8,145,178,0.6)] hover:shadow-[0_20px_60px_-12px_rgba(8,145,178,0.7)]"
                : "bg-accent text-black shadow-[0_0_60px_-12px_rgba(0,229,255,0.8)] hover:shadow-[0_0_80px_-10px_rgba(0,229,255,0.9)]"
            )}
          >
            {checkingOut ? (
              <span className="inline-flex items-center justify-center gap-2">
                <Loader2 className="h-5 w-5 animate-spin" /> REDIRECTING…
              </span>
            ) : (
              "CHECKOUT"
            )}
          </button>
          <p className={cn("mt-3 text-center text-[11px]", faintText)}>
            Secure payment via Stripe · Free shipping over $75
          </p>
        </footer>
      </aside>
    </div>
  );
}
