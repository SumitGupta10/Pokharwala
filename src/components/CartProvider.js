"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { MAX_QTY_PER_LINE } from "@/lib/pricing";
import { CheckIcon } from "./Icons";
import { flyToCart, popBurst } from "@/lib/fx";
import { useLang } from "./LangProvider";
import { productName, variantLabel } from "@/lib/catalog-hi";

const CartContext = createContext(null);
const STORAGE_KEY = "mk_cart_v1";
const keyOf = (item) => `${item.slug}|${item.sku}`;

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const { lang, t } = useLang();

  // Load the saved cart, then refresh names, prices and stock from the server.
  useEffect(() => {
    let saved = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(parsed)) saved = parsed.filter((i) => i && i.slug && i.sku && i.qty > 0);
    } catch {}
    setItems(saved);
    setReady(true);

    if (saved.length === 0) return;
    fetch("/api/products")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data?.products) return;
        setItems((current) =>
          current
            .map((item) => {
              const product = data.products.find((p) => p.slug === item.slug);
              const variant = product?.variants.find((v) => v.sku === item.sku);
              if (!product || !variant || !product.inStock) return null;
              return {
                ...item,
                name: product.name,
                tone: product.tone,
                grade: product.grade,
                category: product.category,
                variantLabel: variant.label,
                price: variant.price,
              };
            })
            .filter(Boolean)
        );
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {}
  }, [items, ready]);

  const add = useCallback((item, qty = 1, { silent = false, from = null } = {}) => {
    if (from) {
      const r = from.getBoundingClientRect();
      popBurst(r.left + r.width / 2, r.top + r.height / 2, { count: 5, power: 70 });
      flyToCart(from);
    }
    setItems((current) => {
      const key = keyOf(item);
      const found = current.find((i) => keyOf(i) === key);
      if (found) {
        return current.map((i) => (keyOf(i) === key ? { ...i, qty: Math.min(MAX_QTY_PER_LINE, i.qty + qty) } : i));
      }
      return [...current, { ...item, qty: Math.min(MAX_QTY_PER_LINE, qty) }];
    });
    if (!silent) {
      setToast({ slug: item.slug, name: item.name, variantLabel: item.variantLabel });
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToast(null), 3200);
    }
  }, []);

  const setQty = useCallback((key, qty) => {
    setItems((current) =>
      qty < 1
        ? current.filter((i) => keyOf(i) !== key)
        : current.map((i) => (keyOf(i) === key ? { ...i, qty: Math.min(MAX_QTY_PER_LINE, qty) } : i))
    );
  }, []);

  const remove = useCallback((key) => setItems((current) => current.filter((i) => keyOf(i) !== key)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      ready,
      count: items.reduce((n, i) => n + i.qty, 0),
      add,
      setQty,
      remove,
      clear,
      keyOf,
    }),
    [items, ready, add, setQty, remove, clear]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast && (
        <div className="toast fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-sm items-center gap-3 rounded-2xl bg-pond-deep px-4 py-3 text-cream shadow-2xl sm:inset-x-auto sm:right-6" role="status">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-pond-deep">
            <CheckIcon width={18} height={18} />
          </span>
          <span className="min-w-0 flex-1 text-sm">
            <span className="block truncate font-semibold">{productName(toast.slug, toast.name, lang)}</span>
            <span className="text-cream/70">
              {t(`${toast.variantLabel} added to cart`, `${variantLabel(toast.variantLabel, lang)} टोकरी में जोड़ा गया`)}
            </span>
          </span>
          <Link href="/cart" onClick={() => setToast(null)} className="shrink-0 rounded-full bg-gold px-3.5 py-1.5 text-sm font-semibold text-pond-deep">
            {t("View cart", "टोकरी देखें")}
          </Link>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
