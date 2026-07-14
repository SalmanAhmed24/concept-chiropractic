import Link from "next/link";
import CartButton from "./shop/CartButton";

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-6 pt-5 md:px-10">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/40 px-6 py-3 shadow-2xl backdrop-blur-xl">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tighter"
        >
          ALIGN<span className="text-accent">⁺</span>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-white/60 md:flex">
          <a href="/#services" className="transition-colors hover:text-white">
            Services
          </a>
          <a href="/#method" className="transition-colors hover:text-white">
            Method
          </a>
          <Link href="/shop" className="transition-colors hover:text-white">
            Shop
          </Link>
          <Link href="/v2" className="transition-colors hover:text-white">
            Light Version
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <CartButton />
          <a
            href="mailto:hello@alignclinic.com"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-black transition-transform duration-300 hover:scale-105"
          >
            Book Now
          </a>
        </div>
      </nav>
    </header>
  );
}
