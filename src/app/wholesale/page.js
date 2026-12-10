import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import QuoteForm, { QuoteButton } from "@/components/QuoteForm";
import { PuffShape } from "@/components/PackArt";
import { BoxIcon, CheckIcon, HandIcon, TruckIcon } from "@/components/Icons";
import { getProducts } from "@/lib/products";
import { site } from "@/lib/site";
import Caravan from "@/components/Caravan";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Bulk & wholesale makhana",
  description: "Wholesale phool makhana direct from Mithila, Bihar for shops, caterers, exporters and snack brands.",
};

const points = [
  { icon: HandIcon, title: "Any grade, sorted to order", text: "4, 5 and 6 Suta, mixed grade and kheer cut. Tell us the size you need and we sort to it." },
  { icon: BoxIcon, title: "From 5 kg to truckloads", text: "5 kg and 10 kg packs ship by courier. Larger lots go by transport in lined gunny or carton packing." },
  { icon: TruckIcon, title: "Direct from the source", text: "You deal with us directly, close to the ponds and processing units of Madhubani and Darbhanga." },
];

// r is the puff radius used in the picture, so the three cards show the real size difference.
const grades = [
  {
    tag: "Top grade",
    name: "6 Suta Jumbo",
    size: "Largest puffs",
    r: 21,
    tone: "from-gold/35 to-gold-soft/60",
    features: ["Hand-picked, largest size", "Even, whole puffs", "Single ingredient, nothing added", "Sorted to order"],
    idealFor: ["Gifting and premium packs", "Roasting and flavouring", "Export buyers", "Retail packing"],
  },
  {
    tag: "Most ordered",
    name: "5 Suta Premium",
    size: "Medium-large puffs",
    r: 17,
    tone: "from-leaf/25 to-gold-soft/50",
    features: ["Hand-sorted to size", "Good all-round grade", "Single ingredient, nothing added", "Sorted to order"],
    idealFor: ["Snack brands", "Sweet shops and kirana", "Caterers", "Retail packing"],
  },
  {
    tag: "Value grade",
    name: "4 Suta Classic",
    size: "Everyday size",
    r: 13,
    tone: "from-lotus/20 to-gold-soft/50",
    features: ["Evenly popped", "Lower price per kg", "Single ingredient, nothing added", "Available in larger lots"],
    idealFor: ["Flavoured makhana", "Kheer and curries", "Hotel and mess kitchens", "Namkeen mixes"],
  },
];

function GradePicture({ r, tone }) {
  const cols = Math.ceil(420 / (r * 2.1)) + 1;
  const rows = Math.ceil(150 / (r * 1.8)) + 1;
  return (
    <div className={`bg-gradient-to-br ${tone}`}>
      <svg viewBox="0 0 400 140" className="block w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: cols * rows }, (_, i) => {
          const c = i % cols;
          const row = Math.floor(i / cols);
          return <PuffShape key={i} x={c * r * 2.1 + (row % 2) * r - 4} y={row * r * 1.8 + 6} r={r} rotate={(i * 67) % 360} />;
        })}
      </svg>
    </div>
  );
}

function Ticks({ title, items }) {
  return (
    <div>
      <h4 className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-cream" style={{ fontFamily: "var(--font-sans)" }}>
        {title}
      </h4>
      <ul className="mt-3 space-y-2 text-sm text-muted">
        {items.map((t) => (
          <li key={t} className="flex items-start gap-2">
            <CheckIcon width={15} height={15} strokeWidth={3} className="mt-0.5 shrink-0 text-leaf" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function WholesalePage() {
  const products = await getProducts();
  const bulk = products.filter((p) => p.category === "bulk");

  return (
    <>
      <section className="bg-pond text-cream">
        <div className="pond-texture">
          <div className="shell grid items-center gap-8 py-14 sm:py-16 lg:grid-cols-[1.25fr_1fr]">
            <div>
            <p className="eyebrow !text-gold">Bulk &amp; wholesale</p>
            <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">Makhana supply for your shop, kitchen or brand.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/75">
              Order 5 kg and 10 kg packs online today, or ask for a quote on 25 kg and above. Sourced and sorted in {site.origin}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="btn btn-gold">Request a quote</a>
              <a href="#packs" className="btn btn-light">See bulk packs</a>
            </div>
            </div>
            <Caravan className="mx-auto w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[460px]" />
          </div>
        </div>
        <div className="mithila-band" />
      </section>

      <section className="shell py-14">
        <div className="grid gap-4 md:grid-cols-3">
          {points.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="card p-6" data-reveal style={{ "--d": `${i * 0.08}s` }}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pond text-gold">
                <Icon />
              </span>
              <h2 className="mt-4 text-xl font-semibold text-cream">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Grades to quote on ---------- */}
      <section className="shell pb-14">
        <div className="text-center" data-reveal>
          <p className="eyebrow">Wholesale grades</p>
          <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">Pick a grade, ask for a price</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">Plain phool makhana, hand-sorted by size. Minimum 25 kg for a quote.</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {grades.map((g, i) => (
            <article key={g.name} className="card pack-card relative flex flex-col overflow-hidden" data-reveal style={{ "--d": `${i * 0.1}s` }}>
              <span className="absolute left-4 top-4 z-10 rounded-full bg-pond px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-cream">{g.tag}</span>
              <GradePicture r={g.r} tone={g.tone} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-semibold text-cream">{g.name}</h3>
                    <p className="mt-1 text-sm text-muted">{g.size}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-cream">Min 25 kg</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <Ticks title="Key features" items={g.features} />
                  <Ticks title="Ideal for" items={g.idealFor} />
                </div>
                <div className="mt-auto pt-6">
                  <QuoteButton grade={g.name} className="btn btn-primary w-full">
                    Request a quote →
                  </QuoteButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {bulk.length > 0 && (
        <section className="shell py-6" id="packs">
          <h2 className="text-4xl font-semibold text-cream">Order bulk packs online</h2>
          <p className="mt-2 text-muted">Shipping is included in the price of 5 kg and 10 kg packs.</p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bulk.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* ---------- Quote form ---------- */}
      <section className="mt-14 scroll-mt-28 bg-gold-soft/35 py-16" id="quote">
        <div className="shell">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">25 kg and above</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">Request a quote</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Makhana prices move with the season and the harvest, so we quote larger orders individually. Share the grade, quantity and your city and we will come back with a price and delivery time.
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_0.9fr] lg:items-start">
            <QuoteForm />
            <div className="grid gap-6">
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-cream">Why order from {site.name}?</h3>
                <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ink">
                  {["Minimum order 25 kg", "Hand-sorted grades", "GST invoice on request", "Private-label packing for regular orders", "Delivery across India"].map((t) => (
                    <li key={t} className="flex items-start gap-2.5">
                      <CheckIcon width={16} height={16} strokeWidth={3} className="mt-1 shrink-0 text-leaf" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-cream">Want to try first?</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Order a small pack from the{" "}
                  <Link href="/shop?c=raw" className="font-semibold text-cream underline decoration-gold decoration-2 underline-offset-4">
                    raw makhana
                  </Link>{" "}
                  range as a sample before you place a bulk order.
                </p>
                {(site.phone || site.email) && (
                  <dl className="mt-4 space-y-1.5 text-sm">
                    {site.phone && (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-cream">Phone</dt>
                        <dd><a href={`tel:${site.phone}`}>{site.phone}</a></dd>
                      </div>
                    )}
                    {site.email && (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-cream">Email</dt>
                        <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
                      </div>
                    )}
                  </dl>
                )}
                {site.whatsapp && (
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-5">
                    Chat on WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
