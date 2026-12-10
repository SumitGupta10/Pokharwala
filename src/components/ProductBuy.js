"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "./CartProvider";
import { toCartItem } from "./QuickAdd";
import { MinusIcon, PlusIcon } from "./Icons";
import { inr } from "@/lib/format";
import { MAX_QTY_PER_LINE } from "@/lib/pricing";

export default function ProductBuy({ product }) {
  const { add } = useCart();
  const router = useRouter();
  const [sku, setSku] = useState(product.variants[0].sku);
  const [qty, setQty] = useState(1);
  const variant = product.variants.find((v) => v.sku === sku) || product.variants[0];
  const per100 = variant.grams >= 100 ? Math.round((variant.price / variant.grams) * 100) : null;

  return (
    <div>
      <div className="flex items-baseline gap-3">
        <span className="font-display text-5xl font-semibold text-cream">{inr(variant.price)}</span>
        <span className="text-sm text-muted">
          {variant.label}
          {per100 ? ` · ${inr(per100)} per 100 g` : ""} · incl. all taxes
        </span>
      </div>

      {product.variants.length > 1 && (
        <fieldset className="mt-7">
          <legend className="text-sm font-semibold text-ink">Pack size</legend>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {product.variants.map((v) => {
              const selected = v.sku === sku;
              return (
                <label
                  key={v.sku}
                  className={`cursor-pointer rounded-2xl border-[1.5px] px-4 py-2.5 text-center transition-colors ${
                    selected ? "border-gold bg-pond text-cream" : "border-line bg-paper text-ink hover:border-gold"
                  }`}
                >
                  <input type="radio" name="variant" value={v.sku} checked={selected} onChange={() => setSku(v.sku)} className="sr-only" />
                  <span className="block text-[0.95rem] font-bold">{v.label}</span>
                  <span className={`block text-xs ${selected ? "text-cream/75" : "text-muted"}`}>{inr(v.price)}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      )}

      {product.inStock ? (
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <div className="inline-flex h-[3.1rem] items-center rounded-full border-[1.5px] border-line bg-paper">
            <button type="button" className="grid h-full w-12 place-items-center text-cream disabled:opacity-40" onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1} aria-label="Decrease quantity">
              <MinusIcon width={18} height={18} />
            </button>
            <span className="w-8 text-center text-base font-bold" aria-live="polite">{qty}</span>
            <button type="button" className="grid h-full w-12 place-items-center text-cream disabled:opacity-40" onClick={() => setQty((q) => Math.min(MAX_QTY_PER_LINE, q + 1))} disabled={qty >= MAX_QTY_PER_LINE} aria-label="Increase quantity">
              <PlusIcon width={18} height={18} />
            </button>
          </div>
          <button type="button" className="btn btn-primary h-[3.1rem] flex-1 sm:flex-none sm:px-9" onClick={(e) => add(toCartItem(product, variant), qty, { from: e.currentTarget })}>
            Add to cart
          </button>
          <button
            type="button"
            className="btn btn-gold h-[3.1rem] flex-1 sm:flex-none sm:px-9"
            onClick={() => {
              add(toCartItem(product, variant), qty, { silent: true });
              router.push("/checkout");
            }}
          >
            Buy now
          </button>
        </div>
      ) : (
        <p className="mt-7 rounded-2xl border border-line bg-paper px-5 py-4 font-semibold text-muted">Sold out for now. Please check back soon.</p>
      )}
    </div>
  );
}
