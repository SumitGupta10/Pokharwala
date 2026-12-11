"use client";

import { useCart } from "./CartProvider";
import { useLang } from "./LangProvider";
import { PlusIcon } from "./Icons";

// The cart always stores English text (it goes into the order as-is);
// cart, checkout and toast translate it for display.
export function toCartItem(product, variant) {
  return {
    slug: product.slug,
    sku: variant.sku,
    name: product.nameEn || product.name,
    grade: product.gradeEn || product.grade,
    tone: product.tone,
    category: product.category,
    variantLabel: variant.labelEn || variant.label,
    price: variant.price,
  };
}

export default function QuickAdd({ product }) {
  const { add } = useCart();
  const { t } = useLang();
  const variant = product.variants[0];

  if (!product.inStock) {
    return <span className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted">{t("Sold out", "स्टॉक ख़त्म")}</span>;
  }

  return (
    <button
      type="button"
      onClick={(e) => add(toCartItem(product, variant), 1, { from: e.currentTarget })}
      className="inline-flex h-11 items-center gap-1.5 rounded-full bg-gold px-4 text-sm font-bold text-pond-deep transition-colors hover:bg-[#eeb53f]"
      aria-label={t(`Add ${product.name} ${variant.label} to cart`, `${product.name} ${variant.label} टोकरी में डालें`)}
    >
      <PlusIcon width={16} height={16} strokeWidth={2.4} /> {t("Add", "जोड़ें")}
    </button>
  );
}
