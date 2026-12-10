import Link from "next/link";
import HeroArt from "@/components/HeroArt";
import ProductCard from "@/components/ProductCard";
import GradeGuide from "@/components/GradeGuide";
import PopField from "@/components/PopField";
import { MithilaMotif, MithilaScene } from "@/components/MithilaArt";
import PackArt from "@/components/PackArt";
import { ArrowIcon, BoxIcon, HandIcon, LeafIcon, PlusIcon, ShieldIcon, TruckIcon } from "@/components/Icons";
import { getProducts } from "@/lib/products";
import { inr } from "@/lib/format";
import { categories, shipping, site } from "@/lib/site";

export const dynamic = "force-dynamic";

const promises = [
  { icon: LeafIcon, title: "Straight from Mithila", text: "Sourced from makhana ponds around Madhubani and Darbhanga." },
  { icon: HandIcon, title: "Sorted by hand", text: "Graded by size, with broken and unpopped pieces taken out." },
  { icon: ShieldIcon, title: "Cash on delivery", text: "No advance payment. Pay in cash when the parcel reaches your door." },
  { icon: TruckIcon, title: "Tracked delivery", text: `Dispatched in ${shipping.dispatchDays}, with a tracking number for every order.` },
];

const steps = [
  { n: "01", title: "Harvested from the pond", text: "Farmers dive for the seeds of the prickly water lily that settle on the pond bed, the way it has been done in Mithila for generations." },
  { n: "02", title: "Dried, roasted and popped", text: "Seeds are sun-dried, roasted in iron pans and struck by hand so the white puff bursts out of its black shell." },
  { n: "03", title: "Graded by size", text: "Puffs pass through sieves measured in suta, then are checked by hand. Bigger and rounder means a higher grade." },
  { n: "04", title: "Packed and shipped to you", text: "We seal each order in food-grade pouches and hand it to the courier with a tracking number." },
];

const faqs = [
  {
    q: "What do 4 Suta, 5 Suta and 6 Suta mean?",
    a: "Suta is the traditional unit traders in Bihar use for makhana size. One suta is about 3 mm, so 4 Suta is a medium puff, 5 Suta is large and 6 Suta is the jumbo, hand-picked grade. Taste is the same; larger grades look better and roast more evenly.",
  },
  {
    q: "How do I pay?",
    a: "All orders are cash on delivery. You pay nothing on the website. When the courier brings your parcel, hand over the order amount in cash. Please keep the exact amount ready.",
  },
  {
    q: "How long does delivery take?",
    a: `Orders are dispatched from Bihar in ${shipping.dispatchDays}. Delivery usually takes ${shipping.deliveryDays} depending on your PIN code. You can follow your parcel on the Track Order page.`,
  },
  {
    q: "What is the delivery charge?",
    a: `Delivery is free on orders above ₹${shipping.freeAbove}. Below that, a flat ₹${shipping.fee} is added at checkout. Bulk packs of 5 kg and 10 kg already include shipping.`,
  },
  {
    q: "How should I store makhana?",
    a: "Keep it in an airtight container away from moisture. Raw makhana stays good for months. If it ever turns soft, dry-roast it on a low flame for a few minutes and it becomes crisp again.",
  },
  {
    q: "Do you supply shops, caterers and brands?",
    a: "Yes. 5 kg and 10 kg packs can be ordered directly on this site. For 25 kg and above, or regular monthly supply, send us a wholesale enquiry and we will share a quote.",
  },
];

const categoryTags = {
  raw: "4 · 5 · 6 Suta",
  roasted: "Ready to eat",
  kitchen: "For cooking",
  gifting: "Festive boxes",
  bulk: "5 kg & 10 kg",
};

// Each room has its own door colour.
const doorColours = {
  raw: "#0f3b2e",
  roasted: "#b8532a",
  kitchen: "#8a6a2c",
  gifting: "#b0405f",
  bulk: "#1f6f7a",
};

export default async function HomePage() {
  const products = await getProducts();
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="pond-texture relative overflow-hidden bg-pond-deep">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
        <div className="shell grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-24 lg:pt-16">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[0.78rem] font-semibold text-cream">
              <span className="h-2 w-2 rounded-full bg-lotus" /> Farm-direct from {site.origin}
            </p>
            <h1 className="rise d1 mt-6 text-[2.7rem] font-semibold leading-[1.04] text-cream sm:text-6xl lg:text-[4.4rem]">
              Makhana, from the <em className="font-medium italic text-leaf">ponds of Mithila</em> to your door.
            </h1>
            <p className="rise d2 mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Hand-sorted phool makhana in every grade, slow-roasted flavours, kitchen packs and bulk sacks. Packed in Mithila and delivered anywhere in India.
            </p>
            <div className="rise d3 mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary">
                Shop makhana <ArrowIcon width={18} height={18} />
              </Link>
              <Link href="/wholesale" className="btn btn-ghost">
                Bulk &amp; wholesale
              </Link>
            </div>
            <dl className="rise d3 mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-xs font-medium text-muted">Grades</dt>
                <dd className="font-display text-base font-semibold text-cream sm:text-xl">4 · 5 · 6 Suta</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Free delivery</dt>
                <dd className="font-display text-base font-semibold text-cream sm:text-xl">Above ₹{shipping.freeAbove}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">Payment</dt>
                <dd className="font-display text-base font-semibold text-cream sm:text-xl">Cash on delivery</dd>
              </div>
            </dl>
          </div>
          <HeroArt />
        </div>
      </section>

      {/* ---------- Marquee ---------- */}
      <div className="overflow-hidden border-y border-line bg-paper py-3.5" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {["Raw phool makhana", "Desi ghee roasted", "Peri peri", "Gur caramel", "Makhana powder", "Kheer cut", "Gift boxes", "5 kg & 10 kg sacks", "Pudina chatpata", "Cream & onion"].map((t) => (
                <span key={t} className="flex items-center gap-5 pr-5 font-display text-lg italic text-cream/80">
                  {t} <span className="h-2 w-2 rotate-45 bg-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Promises ---------- */}
      <section className="shell py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="card flex gap-4 p-5" data-reveal style={{ "--d": `${i * 0.08}s` }}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pond text-gold">
                <Icon />
              </span>
              <div>
                <h3 className="text-base font-semibold text-cream" style={{ fontFamily: "var(--font-sans)", letterSpacing: 0 }}>
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Categories: one doorway per room ---------- */}
      <section className="shell py-10">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
          <div>
            <p className="eyebrow">Rooms of the house</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">Pick a door</h2>
            <p className="mt-3 max-w-xl text-muted">Every kind of makhana has its own room. Open a door and step in.</p>
          </div>
          <Link href="/shop" className="inline-flex items-center gap-1.5 text-sm font-bold text-cream underline decoration-gold decoration-2 underline-offset-4">
            View all products <ArrowIcon width={16} height={16} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((c, i) => {
            const items = products.filter((p) => p.category === c.id);
            if (items.length === 0) return null;
            const from = Math.min(...items.flatMap((x) => x.variants.map((v) => v.price)));
            return (
              <Link
                key={c.id}
                data-reveal
                style={{ "--d": `${i * 0.08}s`, "--door": doorColours[c.id] || "#0f3b2e" }}
                href={`/shop?c=${c.id}`}
                className="doorway group block text-center"
              >
                <span className="doorway-frame">
                  <PackArt product={items[0]} className="doorway-pack h-[62%] w-auto" />
                  <span className="doorway-leaf doorway-leaf-l" aria-hidden="true" />
                  <span className="doorway-leaf doorway-leaf-r" aria-hidden="true" />
                </span>
                <span className="mt-4 block font-display text-xl font-semibold leading-tight text-cream">{c.name}</span>
                <span className="mt-2 inline-block rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-cream">
                  {categoryTags[c.id] || `${items.length} products`}
                </span>
                <span className="mt-2 block text-sm text-muted">
                  From <span className="font-display text-lg font-semibold text-ink">{inr(from)}</span>
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-clay">
                  Step in <ArrowIcon width={16} height={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---------- Featured ---------- */}
      <section className="shell py-14">
        <div data-reveal>
          <p className="eyebrow">Start here</p>
          <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">Popular packs</h2>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* ---------- Pop a makhana ---------- */}
      <section className="shell py-14">
        <div data-reveal>
          <PopField />
        </div>
      </section>

      {/* ---------- Grade guide ---------- */}
      <section className="mt-10 bg-pond text-cream">
        <div className="mithila-band flip" />
        <div className="pond-texture">
          <div className="shell grid gap-10 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:py-20">
            <div data-reveal>
              <p className="eyebrow !text-gold">Know your makhana</p>
              <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">Bigger puff, higher grade.</h2>
              <p className="mt-5 max-w-md leading-relaxed text-cream/75">
                In Bihar, makhana is graded in <strong className="text-cream">suta</strong>, about 3 mm each. We sort every batch so the pack you order is the size you get, shown here to scale.
              </p>
              <Link href="/shop?c=raw" className="btn btn-gold mt-7">
                Shop raw grades <ArrowIcon width={18} height={18} />
              </Link>
            </div>
            <div data-reveal style={{ "--d": "0.15s" }}>
              <GradeGuide />
            </div>
          </div>
        </div>
        <div className="mithila-band" />
      </section>

      {/* ---------- Mithila painting ---------- */}
      <section className="shell pt-20">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">The land it comes from</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">Painted in Mithila, grown in Mithila.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              The same villages that grow makhana are home to Mithila painting, also called Madhubani art: bold ink lines, bright natural colours, and fish, peacocks and lotus drawn on walls for weddings and festivals. Watch one being painted below.
            </p>
          </div>
          <blockquote className="rounded-2xl border border-line bg-paper px-5 py-4 lg:max-w-xs">
            <p className="font-display text-xl font-semibold leading-snug text-cream" lang="mai">
              पग-पग पोखरि, माछ, मखान
            </p>
            <p className="mt-1.5 text-sm text-muted">&ldquo;A pond at every step, with fish and makhana.&rdquo; An old Maithili saying about this land.</p>
          </blockquote>
        </div>
        <div className="mt-8 overflow-hidden rounded-[1.6rem] shadow-[0_30px_60px_-40px_rgba(15,59,46,0.6)]">
          <MithilaScene className="block h-64 w-full sm:h-auto" />
        </div>
      </section>

      {/* ---------- Pond to pack ---------- */}
      <section className="shell py-20">
        <div className="flex items-end justify-between gap-6" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">Pond to pack</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">How makhana reaches you</h2>
          </div>
          <MithilaMotif kind="fish" className="hidden h-16 w-auto shrink-0 sm:block" />
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} className="card relative p-6" data-reveal style={{ "--d": `${i * 0.1}s` }}>
              <span className="font-display text-5xl font-semibold text-gold/70">{s.n}</span>
              <h3 className="mt-4 text-xl font-semibold text-cream">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/process" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-cream underline decoration-gold decoration-2 underline-offset-4">
          See all twelve steps, with pictures <ArrowIcon width={16} height={16} />
        </Link>
      </section>

      {/* ---------- Why makhana ---------- */}
      <section className="shell">
        <div className="grid overflow-hidden rounded-[2rem] border border-line bg-paper lg:grid-cols-2" data-reveal="zoom">
          <div className="p-8 sm:p-12">
            <p className="eyebrow">Why makhana</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream">A light snack with real substance.</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Makhana is the popped seed of the prickly water lily. It is naturally gluten-free and very low in fat, which is why it is a staple for fasting days, tiffin boxes and evening tea.
            </p>
            <ul className="mt-6 space-y-3 text-[0.95rem] text-ink">
              {["Plant protein in every handful", "Very low in fat when dry-roasted", "Naturally gluten-free", "Vrat and upvas friendly"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-leaf/15 text-leaf">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gold-soft/50 p-8 sm:p-12">
            <h3 className="text-2xl font-semibold text-cream">Raw makhana, per 100 g</h3>
            <p className="mt-1 text-sm text-muted">Approximate values. See the pack for exact figures.</p>
            <dl className="mt-6 divide-y divide-pond/15 border-y border-gold/15">
              {[
                ["Energy", "about 350 kcal"],
                ["Protein", "about 9.7 g"],
                ["Carbohydrate", "about 77 g"],
                ["Fat", "under 1 g"],
              ].map(([k, val]) => (
                <div key={k} className="flex items-baseline justify-between py-3.5">
                  <dt className="font-medium text-ink">{k}</dt>
                  <dd className="font-display text-xl font-semibold text-cream">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- Wholesale ---------- */}
      <section className="shell py-20">
        <div className="pond-texture relative overflow-hidden rounded-[2rem] bg-pond-deep px-8 py-12 text-cream sm:px-14 sm:py-16" data-reveal="zoom">
          <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-gold">
                <BoxIcon width={16} height={16} /> For shops, caterers and brands
              </span>
              <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">Need 25 kg or more?</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-cream/75">
                We supply sweet shops, kirana stores, caterers, exporters and snack brands directly from Mithila. Tell us the grade and quantity and we will send a quote.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/wholesale" className="btn btn-gold">
                Get a wholesale quote
              </Link>
              <Link href="/shop?c=bulk" className="btn btn-light">
                Order 5 kg / 10 kg now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="shell pb-6">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Good to know</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">Questions, answered</h2>
            <p className="mt-4 text-muted">
              Something else on your mind?{" "}
              <Link href="/contact" className="font-semibold text-cream underline decoration-gold decoration-2 underline-offset-4">
                Contact us
              </Link>
              .
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={f.q} className="card group px-6 py-1" data-reveal style={{ "--d": `${i * 0.05}s` }}>
                <summary className="flex items-center justify-between gap-4 py-4 text-[1.05rem] font-semibold text-cream">
                  {f.q}
                  <span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-soft text-cream transition-transform">
                    <PlusIcon width={16} height={16} strokeWidth={2.4} />
                  </span>
                </summary>
                <p className="pb-5 pr-10 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
