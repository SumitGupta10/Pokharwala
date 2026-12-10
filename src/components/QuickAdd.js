"use client";

import { useCart } from "./CartProvider";
import { PlusIcon } from "./Icons";

export function toCartItem(product, variant) {
  return {
    slug: product.slug,
    sku: variant.sku,
    name: product.name,
    grade: product.grade,
    tone: product.tone,
    category: product.category,
    variantLabel: variant.label,
    price: variant.price,
  };
}

export default function QuickAdd({ product }) {
  const { add } = useCart();
  const variant = product.variants[0];

  if (!product.inStock) {
    return <span className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted">Sold out</span>;
  }

  return (
    <button
      type="button"
      onClick={(e) => add(toCartItem(product, variant), 1, { from: e.currentTarget })}
      className="inline-flex h-11 items-center gap-1.5 rounded-full bg-gold px-4 text-sm font-bold text-pond-deep transition-colors hover:bg-[#eeb53f]"
      aria-label={`Add ${product.name} ${variant.label} to cart`}
    >
      <PlusIcon width={16} height={16} strokeWidth={2.4} /> Add
    </button>
  );
}
