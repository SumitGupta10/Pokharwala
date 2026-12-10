"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { CartIcon, CloseIcon, Logo, MenuIcon } from "./Icons";
import { shipping } from "@/lib/site";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/process", label: "Our Process" },
  { href: "/wholesale", label: "Bulk & Wholesale" },
  { href: "/about", label: "Our Story" },
  { href: "/track", label: "Track Order" },
];

export default function Header() {
  const { count, ready } = useCart();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-pond-deep text-cream">
        <div className="shell flex items-center justify-center gap-2 py-2 text-center text-[0.78rem] font-medium">
          <span className="hidden h-1.5 w-1.5 rounded-full bg-gold sm:inline-block" />
          Cash on delivery · Free delivery above ₹{shipping.freeAbove} · Packed in Mithila, Bihar
        </div>
      </div>

      <div className="border-b border-line bg-night/70 backdrop-blur-xl">
        <div className="shell flex h-[4.25rem] items-center justify-between gap-4">
          <Link href="/" aria-label="Pokharwala home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-[0.93rem] font-semibold text-ink/80 transition-colors hover:text-leaf">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/cart"
              id="cart-button"
              className="relative inline-flex h-11 items-center gap-2 rounded-full bg-pond px-4 text-sm font-semibold text-cream transition-colors hover:bg-pond-deep"
              aria-label={`Cart, ${count} items`}
            >
              <CartIcon width={20} height={20} />
              <span className="hidden sm:inline">Cart</span>
              {ready && count > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.72rem] font-bold text-pond-deep">{count}</span>
              )}
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-cream lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-line bg-night lg:hidden" aria-label="Mobile">
            <div className="shell flex flex-col py-2">
              {links.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-line/70 py-3.5 text-base font-semibold text-ink last:border-0">
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
