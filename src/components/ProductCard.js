import Link from "next/link";
import PackArt from "./PackArt";
import QuickAdd from "./QuickAdd";
import Tilt from "./Tilt";
import { inr } from "@/lib/format";
import { tones } from "@/lib/catalog";

// `index` staggers the slide-in when several cards appear together.
// Pass a product already run through localizeProduct(), plus the page's `t`.
export default function ProductCard({ product, index = 0, t = (en) => en }) {
  const tone = tones[product.tone] || tones.pond;
  const from = Math.min(...product.variants.map((v) => v.price));
  const first = product.variants[0];

  return (
    <div data-reveal style={{ "--d": `${(index % 4) * 0.08}s` }} className="h-full">
      <Tilt
        as="article"
        className="pack-card doorway doorway-auto group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-paper hover:shadow-[0_24px_50px_-30px_rgba(15,59,46,0.55)]"
      >
        {/* The pack stands in an arched doorway in the pack's own colour; the doors open as the card scrolls into view. */}
        <Link href={`/product/${product.slug}`} className="relative block px-5 pt-5" aria-label={product.name}>
          {product.badge && (
            <span className="absolute left-6 top-6 z-10 rounded-full bg-pond px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-cream">
              {product.badge}
            </span>
          )}
          {!product.inStock && (
            <span className="absolute right-6 top-6 z-10 rounded-full bg-lotus px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-white">
              {t("Sold out", "स्टॉक ख़त्म")}
            </span>
          )}
          <span className="doorway-frame doorway-frame-wide" style={{ "--door": tone.bg }}>
            <PackArt product={product} className="relative h-[78%] w-auto" />
            <span className="doorway-leaf doorway-leaf-l" aria-hidden="true" />
            <span className="doorway-leaf doorway-leaf-r" aria-hidden="true" />
          </span>
        </Link>

        <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-leaf">{product.grade}</p>
          <h3 className="mt-1 text-[1.15rem] font-semibold leading-snug text-cream">
            <Link href={`/product/${product.slug}`} className="hover:underline decoration-gold decoration-2 underline-offset-4">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{product.short}</p>

          <div className="relative z-10 mt-auto flex items-end justify-between gap-3 pt-4">
            <p className="leading-tight">
              <span className="block text-[0.7rem] font-medium text-muted">
                {product.variants.length > 1 ? `${t("From", "शुरुआत")} · ${first.label}` : first.label}
              </span>
              <span className="font-display text-[1.45rem] font-semibold text-ink">{inr(from)}</span>
            </p>
            <QuickAdd product={product} />
          </div>
        </div>
      </Tilt>
    </div>
  );
}
