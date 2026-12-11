import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/products";
import { categories, shipping } from "@/lib/site";
import Mural from "@/components/Mural";
import { getT } from "@/lib/lang";
import { localizeCategory, localizeProducts } from "@/lib/catalog-hi";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { t } = await getT();
  return {
    title: t("Shop makhana", "मखाना खरीदें"),
    description: t(
      "Raw phool makhana in 4, 5 and 6 Suta grades, roasted flavours, makhana powder, gift boxes and bulk packs.",
      "4, 5 और 6 सूता ग्रेड में कच्चा फूल मखाना, भुने फ्लेवर, मखाना पाउडर, गिफ़्ट बॉक्स और थोक पैक।"
    ),
  };
}

export default async function ShopPage({ searchParams }) {
  const { c } = await searchParams;
  const { lang, t } = await getT();
  const cats = categories.map((cat) => localizeCategory(cat, lang));
  const active = cats.find((cat) => cat.id === c) || null;
  const products = localizeProducts(await getProducts(), lang);
  const groups = (active ? [active] : cats)
    .map((cat) => ({ ...cat, items: products.filter((p) => p.category === cat.id) }))
    .filter((g) => g.items.length > 0);
  const shown = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="shell pb-10 pt-6 sm:pt-8">
      <header className="page-hero shop-hero grid items-center gap-6 px-7 py-10 sm:px-12 sm:py-12 lg:grid-cols-[1.25fr_1fr]">
        <div className="relative">
          <p className="eyebrow rise">{t("Direct from the farm", "सीधे खेत से")}</p>
          <h1 className="rise d1 mt-3 text-[2.6rem] font-semibold leading-[1.08] text-cream sm:text-5xl xl:text-6xl">
            {active ? (
              active.name
            ) : lang === "hi" ? (
              <>सबसे बढ़िया मखाना, <em className="font-medium italic">खेत से ताज़ा</em></>
            ) : (
              <>Buy the best makhana, <em className="font-medium italic">farm fresh</em></>
            )}
          </h1>
          <p className="rise d2 mt-5 max-w-xl text-lg text-muted">
            {active
              ? active.blurb
              : t(
                  "Every kind of makhana we pack: raw grades, roasted flavours, kitchen packs, gift boxes and bulk sacks.",
                  "हम जो भी मखाना पैक करते हैं, सब यहाँ है: कच्चे ग्रेड, भुने फ्लेवर, रसोई पैक, गिफ़्ट बॉक्स और थोक बोरियाँ।"
                )}
          </p>
          <dl className="rise d3 mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {[
              [String(shown), shown === 1 ? t("product", "प्रोडक्ट") : t("products", "प्रोडक्ट")],
              [`₹${shipping.freeAbove}+`, t("free delivery", "मुफ़्त डिलीवरी")],
              ["COD", t("pay on delivery", "डिलीवरी पर भुगतान")],
            ].map(([big, small], i) => (
              <div key={i}>
                <dt className="font-display text-3xl font-semibold text-gold">{big}</dt>
                <dd className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{small}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Mural kind="basket" dark className="mx-auto w-full max-w-[250px] sm:max-w-[320px] lg:max-w-[400px]" />
      </header>

      <nav className="mt-8 flex gap-2.5 overflow-x-auto px-1 pb-3 pt-1" aria-label={t("Product categories", "प्रोडक्ट की श्रेणियाँ")}>
        <Tab href="/shop" active={!active}>{t("All", "सभी")}</Tab>
        {cats.map((cat) => (
          <Tab key={cat.id} href={`/shop?c=${cat.id}`} active={active?.id === cat.id}>
            {cat.name}
          </Tab>
        ))}
      </nav>

      {groups.map((group) => (
        <section key={group.id} className="mt-12" id={group.id}>
          {!active && (
            <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b border-line pb-4">
              <div>
                <h2 className="text-3xl font-semibold text-cream">{group.name}</h2>
                <p className="mt-1 text-sm text-muted">{group.blurb}</p>
              </div>
              <span className="text-sm font-semibold text-muted">{t(`${group.items.length} products`, `${group.items.length} प्रोडक्ट`)}</span>
            </div>
          )}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {group.items.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} t={t} />
            ))}
          </div>
        </section>
      ))}

      {groups.length === 0 && <p className="mt-12 text-muted">{t("No products here yet.", "यहाँ अभी कोई प्रोडक्ट नहीं है।")}</p>}
    </div>
  );
}

function Tab({ href, active, children }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`chip shrink-0 ${active ? "is-active" : ""}`}
    >
      {children}
    </Link>
  );
}
