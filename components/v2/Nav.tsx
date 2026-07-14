import Link from "next/link";
import CartButton from "@/components/shop/CartButton";

export default function NavLight() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-6 pt-5 md:px-10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-slate-900/10 bg-white/70 px-6 py-3 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.25)] backdrop-blur-xl">
        <Link
          href="/v2"
          className="font-display text-lg font-bold tracking-tighter text-slate-900"
        >
          ALIGN<span className="text-cyan-600">⁺</span>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-slate-500 md:flex">
          <a
            href="/v2#services"
            className="transition-colors hover:text-slate-900"
          >
            Services
          </a>
          <a
            href="/v2#method"
            className="transition-colors hover:text-slate-900"
          >
            Method
          </a>
          <Link
            href="/v2/shop"
            className="transition-colors hover:text-slate-900"
          >
            Shop
          </Link>
          <Link href="/" className="transition-colors hover:text-slate-900">
            Dark Version
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <CartButton light />
          <a
            href="mailto:hello@alignclinic.com"
            className="rounded-full bg-cyan-600 px-5 py-2 text-sm font-semibold text-white transition-transform duration-300 hover:scale-105"
          >
            Book Now
          </a>
        </div>
      </nav>
    </header>
  );
}
