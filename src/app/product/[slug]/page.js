import Link from "next/link";
import { notFound } from "next/navigation";
import PackArt, { Puff } from "@/components/PackArt";
import ProductBuy from "@/components/ProductBuy";
import ProductCard from "@/components/ProductCard";
import { CheckIcon, HandIcon, ShieldIcon, TruckIcon } from "@/components/Icons";
import { getProducts } from "@/lib/products";
import { tones } from "@/lib/catalog";
import { categories, shipping, site } from "@/lib/site";
import { getT } from "@/lib/lang";
import { localizeCategory, localizeProduct, localizeProducts } from "@/lib/catalog-hi";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const products = await getProducts();
  const { lang, t } = await getT();
  const product = localizeProduct(products.find((p) => p.slug === slug), lang);
  if (!product) return { title: t("Product not found", "प्रोडक्ट नहीं मिला") };
  return { title: `${product.name} (${product.grade})`, description: product.short };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const { lang, t } = await getT();
  const products = localizeProducts(await getProducts(), lang);
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const tone = tones[product.tone] || tones.pond;
  const rawCategory = categories.find((c) => c.id === product.category);
  const category = rawCategory && localizeCategory(rawCategory, lang);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  const isBulk = product.category === "bulk";

  return (
    <div className="shell pb-10 pt-8">
      <nav className="text-sm text-muted" aria-label={t("Breadcrumb", "आप यहाँ हैं")}>
        <Link href="/shop" className="hover:text-cream">{t("Shop", "दुकान")}</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?c=${product.category}`} className="hover:text-cream">{category?.name}</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* art */}
        <div
          className="pack-card relative grid min-h-[24rem] place-items-center overflow-hidden rounded-[2rem] border border-line p-10 lg:sticky lg:top-32 lg:min-h-[34rem] lg:self-start"
          style={{ background: `linear-gradient(150deg, ${tone.bg}26, ${tone.accent}3d)` }}
        >
          {product.badge && (
            <span className="absolute left-6 top-6 rounded-full bg-pond px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-cream">{product.badge}</span>
          )}
          <PackArt product={product} className="relative h-[20rem] w-auto lg:h-[27rem]" />
        </div>

        {/* details */}
        <div>
          <p className="eyebrow">{product.grade}</p>
          <h1 className="mt-2 text-4xl font-semibold leading-tight text-cream sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{product.short}</p>

          <div className="mt-7">
            <ProductBuy product={product} />
          </div>

          <ul className="mt-8 grid gap-3 rounded-[1.4rem] border border-line bg-paper p-5 text-sm sm:grid-cols-3">
            <li className="flex items-start gap-2.5">
              <TruckIcon className="mt-0.5 shrink-0 text-leaf" width={20} height={20} />
              <span>
                <strong className="block text-ink">{isBulk
                    ? t("Shipping included", "डिलीवरी शामिल")
                    : t(`Free delivery above ₹${shipping.freeAbove}`, `₹${shipping.freeAbove} से ऊपर मुफ़्त डिलीवरी`)}
                </strong>
                <span className="text-muted">
                  {t(
                    `Dispatch in ${shipping.dispatchDays}`,
                    `${shipping.dispatchDays.replace("working days", "कार्य दिवस")} में रवाना`
                  )}
                </span>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <HandIcon className="mt-0.5 shrink-0 text-leaf" width={20} height={20} />
              <span>
                <strong className="block text-ink">{t("Cash on delivery", "कैश ऑन डिलीवरी")}</strong>
                <span className="text-muted">{t("Pay when it arrives", "सामान पहुँचने पर भुगतान करें")}</span>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldIcon className="mt-0.5 shrink-0 text-leaf" width={20} height={20} />
              <span>
                <strong className="block text-ink">{t("Damaged in transit?", "रास्ते में ख़राब हो गया?")}</strong>
                <span className="text-muted">
                  <Link href="/policies/refunds" className="underline underline-offset-2">{t("We replace or refund", "हम बदलेंगे या पैसे लौटाएँगे")}</Link>
                </span>
              </span>
            </li>
          </ul>

          <div className="mt-9">
            <h2 className="text-2xl font-semibold text-cream">{t("About this pack", "इस पैक के बारे में")}</h2>
            <p className="mt-3 leading-relaxed text-ink/85">{product.description}</p>
            <ul className="mt-5 space-y-2.5">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 text-[0.95rem] text-ink">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-leaf/15 text-leaf">
                    <CheckIcon width={14} height={14} strokeWidth={3} />
                  </span>
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <dl className="mt-9 divide-y divide-line border-y border-line text-sm">
            <Row k={t("Origin", "कहाँ से")} v={t(site.origin, "मिथिला, बिहार")} />
            <Row
              k={t("Storage", "रखने का तरीका")}
              v={t(
                "Keep airtight, away from moisture. Re-crisp on a low flame if it softens.",
                "हवाबंद डिब्बे में, नमी से दूर रखें। नरम हो जाए तो धीमी आँच पर फिर से कुरकुरा कर लें।"
              )}
            />
            <Row
              k={t("Shelf life", "कब तक अच्छा रहेगा")}
              v={
                product.category === "roasted"
                  ? t("Best within 4 months of packing", "पैकिंग के 4 महीने के अंदर सबसे अच्छा")
                  : t("Best within 9 months of packing", "पैकिंग के 9 महीने के अंदर सबसे अच्छा")
              }
            />
            {site.fssai && <Row k={t("FSSAI Lic. No.", "FSSAI लाइसेंस नंबर")} v={site.fssai} />}
          </dl>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-3xl font-semibold text-cream">{t(`More from ${category?.name}`, `${category?.name} में और भी`)}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} t={t} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div className="flex gap-6 py-3.5">
      <dt className="w-28 shrink-0 font-semibold text-ink">{k}</dt>
      <dd className="text-muted">{v}</dd>
    </div>
  );
}
