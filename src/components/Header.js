"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { useLang } from "./LangProvider";
import LangToggle from "./LangToggle";
import { CartIcon, CloseIcon, Logo, MenuIcon } from "./Icons";
import { shipping } from "@/lib/site";

const linkData = [
  { href: "/shop", en: "Shop", hi: "दुकान" },
  { href: "/process", en: "Our Process", hi: "हमारी प्रक्रिया" },
  { href: "/wholesale", en: "Bulk & Wholesale", hi: "थोक" },
  { href: "/about", en: "Our Story", hi: "हमारी कहानी" },
  { href: "/track", en: "Track Order", hi: "ऑर्डर ट्रैक करें" },
];

export default function Header() {
  const { count, ready } = useCart();
  const { t } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = linkData.map((l) => ({ href: l.href, label: t(l.en, l.hi) }));

  useEffect(() => setOpen(false), [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-pond-deep text-cream">
        <div className="shell flex items-center justify-center gap-2 py-2 text-center text-[0.78rem] font-medium">
          <span className="hidden h-1.5 w-1.5 rounded-full bg-gold sm:inline-block" />
          {t(
            `Cash on delivery · Free delivery above ₹${shipping.freeAbove} · Packed in Mithila, Bihar`,
            `कैश ऑन डिलीवरी · ₹${shipping.freeAbove} से ऊपर मुफ़्त डिलीवरी · मिथिला, बिहार में पैक`
          )}
        </div>
      </div>

      <div className="border-b border-line bg-night/70 backdrop-blur-xl">
        <div className="shell flex h-[4.25rem] items-center justify-between gap-3">
          <Link href="/" aria-label={t("Pokharwala home", "पोखरवाला होम")} className="shrink-0">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label={t("Main", "मुख्य")}>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-[0.93rem] font-semibold text-ink/80 transition-colors hover:text-leaf">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LangToggle />
            <Link
              href="/cart"
              id="cart-button"
              className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center gap-2 rounded-full bg-pond text-sm font-semibold text-cream transition-colors hover:bg-pond-deep sm:w-auto sm:px-4"
              aria-label={t(`Cart, ${count} items`, `टोकरी, ${count} सामान`)}
            >
              <CartIcon width={20} height={20} />
              <span className="hidden sm:inline">{t("Cart", "टोकरी")}</span>
              {ready && count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.72rem] font-bold text-pond-deep sm:static">{count}</span>
              )}
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line bg-paper text-cream lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? t("Close menu", "मेन्यू बंद करें") : t("Open menu", "मेन्यू खोलें")}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-line bg-night lg:hidden" aria-label={t("Mobile", "मोबाइल")}>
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
