"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { useLang } from "@/components/LangProvider";
import { productName, variantLabel } from "@/lib/catalog-hi";
import MiniPack from "@/components/MiniPack";
import { ArrowIcon, HandIcon, MinusIcon, PlusIcon, TrashIcon } from "@/components/Icons";
import { computeTotals, MAX_QTY_PER_LINE } from "@/lib/pricing";
import { inr } from "@/lib/format";
import { shipping } from "@/lib/site";

export default function CartPage() {
  const { items, ready, setQty, remove, keyOf } = useCart();
  const { lang, t } = useLang();
  const totals = computeTotals(items);

  if (!ready) {
    return <div className="shell py-24 text-center text-muted">{t("Loading your cart…", "आपकी टोकरी खुल रही है…")}</div>;
  }

  if (items.length === 0) {
    return (
      <div className="shell py-24 text-center">
        <h1 className="text-5xl font-semibold text-cream">{t("Your cart is empty", "आपकी टोकरी ख़ाली है")}</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          {t(
            "Pick a grade of raw makhana or try a roasted flavour. Your cart is saved on this device.",
            "कच्चे मखाने का कोई ग्रेड चुनिए या कोई भुना फ्लेवर आज़माइए। आपकी टोकरी इसी डिवाइस पर सेव रहती है।"
          )}
        </p>
        <Link href="/shop" className="btn btn-primary mt-8">
          {t("Shop makhana", "मखाना खरीदें")} <ArrowIcon width={18} height={18} />
        </Link>
      </div>
    );
  }

  const progress = Math.min(100, Math.round(((shipping.freeAbove - totals.toFreeShipping) / shipping.freeAbove) * 100));

  return (
    <div className="shell pb-10 pt-10">
      <h1 className="text-5xl font-semibold text-cream">{t("Your cart", "आपकी टोकरी")}</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {totals.shippingFee > 0 && (
            <div className="mb-5 rounded-2xl border border-line bg-paper p-4">
              <p className="text-sm font-semibold text-cream">
                {t(
                  `Add ${inr(totals.toFreeShipping)} more for free delivery`,
                  `मुफ़्त डिलीवरी के लिए ${inr(totals.toFreeShipping)} का और सामान जोड़ें`
                )}
              </p>
              <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-leaf transition-all" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          <ul className="card divide-y divide-line">
            {items.map((item) => {
              const key = keyOf(item);
              const name = productName(item.slug, item.name, lang);
              return (
                <li key={key} className="flex gap-4 p-4 sm:p-5">
                  <MiniPack tone={item.tone} size={72} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link href={`/product/${item.slug}`} className="font-display text-lg font-semibold leading-snug text-cream hover:underline">
                          {name}
                        </Link>
                        <p className="text-sm text-muted">
                          {variantLabel(item.variantLabel, lang)} · {t(`${inr(item.price)} each`, `${inr(item.price)} प्रति पैक`)}
                        </p>
                      </div>
                      <p className="shrink-0 font-display text-lg font-semibold text-ink">{inr(item.price * item.qty)}</p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex h-10 items-center rounded-full border border-line bg-night">
                        <button type="button" className="grid h-full w-10 place-items-center text-cream" onClick={() => setQty(key, item.qty - 1)} aria-label={t(`Decrease ${item.name}`, `${name} की मात्रा घटाएँ`)}>
                          <MinusIcon width={16} height={16} />
                        </button>
                        <span className="w-7 text-center text-sm font-bold">{item.qty}</span>
                        <button type="button" className="grid h-full w-10 place-items-center text-cream disabled:opacity-40" onClick={() => setQty(key, item.qty + 1)} disabled={item.qty >= MAX_QTY_PER_LINE} aria-label={t(`Increase ${item.name}`, `${name} की मात्रा बढ़ाएँ`)}>
                          <PlusIcon width={16} height={16} />
                        </button>
                      </div>
                      <button type="button" onClick={() => remove(key)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted hover:text-[#b03a2e]">
                        <TrashIcon width={16} height={16} /> {t("Remove", "हटाएँ")}
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <Link href="/shop" className="mt-5 inline-block text-sm font-bold text-cream underline decoration-gold decoration-2 underline-offset-4">
            {t("Continue shopping", "और खरीदारी करें")}
          </Link>
        </div>

        <aside className="card h-fit p-6 lg:sticky lg:top-32">
          <h2 className="text-2xl font-semibold text-cream">{t("Order summary", "ऑर्डर का हिसाब")}</h2>
          <dl className="mt-5 space-y-3 text-[0.95rem]">
            <div className="flex justify-between">
              <dt className="text-muted">{t("Subtotal", "कुल सामान")}</dt>
              <dd className="font-semibold">{inr(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">{t("Delivery", "डिलीवरी शुल्क")}</dt>
              <dd className="font-semibold">{totals.shippingFee ? inr(totals.shippingFee) : <span className="text-leaf">{t("Free", "मुफ़्त")}</span>}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-4">
              <dt className="font-semibold text-ink">{t("Total", "कुल")}</dt>
              <dd className="font-display text-3xl font-semibold text-cream">{inr(totals.total)}</dd>
            </div>
          </dl>
          <p className="mt-1 text-right text-xs text-muted">{t("Inclusive of all taxes", "सभी टैक्स शामिल")}</p>
          <Link href="/checkout" className="btn btn-primary mt-6 w-full">
            {t("Checkout", "चेकआउट")} <ArrowIcon width={18} height={18} />
          </Link>
          <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
            <HandIcon width={14} height={14} />{" "}
            {t("Cash on delivery. Pay when it arrives.", "कैश ऑन डिलीवरी। सामान पहुँचने पर भुगतान करें।")}
          </p>
        </aside>
      </div>
    </div>
  );
}
