import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import QuoteForm, { QuoteButton } from "@/components/QuoteForm";
import { PuffShape } from "@/components/PackArt";
import { BoxIcon, CheckIcon, HandIcon, TruckIcon } from "@/components/Icons";
import { getProducts } from "@/lib/products";
import { localizeProducts } from "@/lib/catalog-hi";
import { getT } from "@/lib/lang";
import { site } from "@/lib/site";
import Caravan from "@/components/Caravan";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const { t } = await getT();
  return {
    title: t("Bulk & wholesale makhana", "थोक मखाना"),
    description: t(
      "Wholesale phool makhana direct from Mithila, Bihar for shops, caterers, exporters and snack brands.",
      "दुकानों, कैटरर, निर्यातकों और स्नैक ब्रांड के लिए मिथिला, बिहार से सीधे थोक फूल मखाना।"
    ),
  };
}

const points = [
  {
    icon: HandIcon,
    title: { en: "Any grade, sorted to order", hi: "कोई भी ग्रेड, ऑर्डर के हिसाब से छँटाई" },
    text: {
      en: "4, 5 and 6 Suta, mixed grade and kheer cut. Tell us the size you need and we sort to it.",
      hi: "4, 5 और 6 सूता, मिला-जुला ग्रेड और खीर कट। आपको जो आकार चाहिए, बताइए, हम उसी हिसाब से छाँट देंगे।",
    },
  },
  {
    icon: BoxIcon,
    title: { en: "From 5 kg to truckloads", hi: "5 किलो से लेकर ट्रक भर तक" },
    text: {
      en: "5 kg and 10 kg packs ship by courier. Larger lots go by transport in lined gunny or carton packing.",
      hi: "5 किलो और 10 किलो के पैक कूरियर से जाते हैं। बड़े लॉट ट्रांसपोर्ट से, लाइनर वाली बोरी या कार्टन पैकिंग में जाते हैं।",
    },
  },
  {
    icon: TruckIcon,
    title: { en: "Direct from the source", hi: "सीधे स्रोत से" },
    text: {
      en: "You deal with us directly, close to the ponds and processing units of Madhubani and Darbhanga.",
      hi: "आप सीधे हमसे बात करते हैं, जो मधुबनी और दरभंगा के पोखरों और प्रोसेसिंग यूनिटों के पास हैं।",
    },
  },
];

// r is the puff radius used in the picture, so the three cards show the real size difference.
// `name` stays English: it is the value sent to the quote form. Hindi fields end in Hi.
const grades = [
  {
    tag: "Top grade",
    tagHi: "टॉप ग्रेड",
    name: "6 Suta Jumbo",
    nameHi: "6 सूता जंबो",
    size: "Largest puffs",
    sizeHi: "सबसे बड़े दाने",
    r: 21,
    tone: "from-gold/35 to-gold-soft/60",
    features: ["Hand-picked, largest size", "Even, whole puffs", "Single ingredient, nothing added", "Sorted to order"],
    featuresHi: ["हाथ से चुना, सबसे बड़ा आकार", "एक जैसे, साबुत दाने", "सिर्फ़ मखाना, कुछ भी मिलाया नहीं", "ऑर्डर के हिसाब से छँटाई"],
    idealFor: ["Gifting and premium packs", "Roasting and flavouring", "Export buyers", "Retail packing"],
    idealForHi: ["उपहार और प्रीमियम पैक", "भूनने और फ्लेवर के लिए", "निर्यात के खरीदार", "रिटेल पैकिंग"],
  },
  {
    tag: "Most ordered",
    tagHi: "सबसे ज़्यादा ऑर्डर होने वाला",
    name: "5 Suta Premium",
    nameHi: "5 सूता प्रीमियम",
    size: "Medium-large puffs",
    sizeHi: "मध्यम-बड़े दाने",
    r: 17,
    tone: "from-leaf/25 to-gold-soft/50",
    features: ["Hand-sorted to size", "Good all-round grade", "Single ingredient, nothing added", "Sorted to order"],
    featuresHi: ["आकार के हिसाब से हाथ से छाँटा", "हर काम के लिए अच्छा ग्रेड", "सिर्फ़ मखाना, कुछ भी मिलाया नहीं", "ऑर्डर के हिसाब से छँटाई"],
    idealFor: ["Snack brands", "Sweet shops and kirana", "Caterers", "Retail packing"],
    idealForHi: ["स्नैक ब्रांड", "मिठाई की दुकान और किराना दुकान", "कैटरर", "रिटेल पैकिंग"],
  },
  {
    tag: "Value grade",
    tagHi: "किफ़ायती ग्रेड",
    name: "4 Suta Classic",
    nameHi: "4 सूता क्लासिक",
    size: "Everyday size",
    sizeHi: "रोज़ का आकार",
    r: 13,
    tone: "from-lotus/20 to-gold-soft/50",
    features: ["Evenly popped", "Lower price per kg", "Single ingredient, nothing added", "Available in larger lots"],
    featuresHi: ["बराबर फूला हुआ", "प्रति किलो कम दाम", "सिर्फ़ मखाना, कुछ भी मिलाया नहीं", "बड़े लॉट में भी उपलब्ध"],
    idealFor: ["Flavoured makhana", "Kheer and curries", "Hotel and mess kitchens", "Namkeen mixes"],
    idealForHi: ["फ्लेवर वाला मखाना", "खीर और सब्ज़ी", "होटल और मेस की रसोई", "नमकीन मिक्स"],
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
  const { lang, t } = await getT();
  const hi = lang === "hi";
  const products = await getProducts();
  const bulk = localizeProducts(
    products.filter((p) => p.category === "bulk"),
    lang
  );
  const origin = hi ? site.origin.replace("Mithila", "मिथिला").replace("Bihar", "बिहार") : site.origin;

  return (
    <>
      <section className="bg-pond text-cream">
        <div className="pond-texture">
          <div className="shell grid items-center gap-8 py-14 sm:py-16 lg:grid-cols-[1.25fr_1fr]">
            <div>
            <p className="eyebrow !text-gold">{t("Bulk & wholesale", "थोक ऑर्डर")}</p>
            <h1 className="mt-3 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">
              {t("Makhana supply for your shop, kitchen or brand.", "आपकी दुकान, रसोई या ब्रांड के लिए मखाना सप्लाई।")}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cream/75">
              {hi ? (
                <>5 किलो और 10 किलो के पैक आज ही ऑनलाइन ऑर्डर करें, या 25 किलो और उससे ज़्यादा के लिए कोटेशन माँगें। {origin} से ख़रीदा और वहीं छाँटा गया।</>
              ) : (
                <>Order 5 kg and 10 kg packs online today, or ask for a quote on 25 kg and above. Sourced and sorted in {site.origin}.</>
              )}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#quote" className="btn btn-gold">{t("Request a quote", "कोटेशन माँगें")}</a>
              <a href="#packs" className="btn btn-light">{t("See bulk packs", "थोक पैक देखें")}</a>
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
            <div key={title.en} className="card p-6" data-reveal style={{ "--d": `${i * 0.08}s` }}>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pond text-gold">
                <Icon />
              </span>
              <h2 className="mt-4 text-xl font-semibold text-cream">{t(title.en, title.hi)}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(text.en, text.hi)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Grades to quote on ---------- */}
      <section className="shell pb-14">
        <div className="text-center" data-reveal>
          <p className="eyebrow">{t("Wholesale grades", "थोक ग्रेड")}</p>
          <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">{t("Pick a grade, ask for a price", "ग्रेड चुनिए, दाम पूछिए")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            {t(
              "Plain phool makhana, hand-sorted by size. Minimum 25 kg for a quote.",
              "सादा फूल मखाना, आकार के हिसाब से हाथ से छाँटा हुआ। कोटेशन के लिए कम से कम 25 किलो।"
            )}
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {grades.map((g, i) => (
            <article key={g.name} className="card pack-card relative flex flex-col overflow-hidden" data-reveal style={{ "--d": `${i * 0.1}s` }}>
              <span className="absolute left-4 top-4 z-10 rounded-full bg-pond px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-cream">{t(g.tag, g.tagHi)}</span>
              <GradePicture r={g.r} tone={g.tone} />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-2xl font-semibold text-cream">{t(g.name, g.nameHi)}</h3>
                    <p className="mt-1 text-sm text-muted">{t(g.size, g.sizeHi)}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-gold-soft px-3 py-1 text-xs font-bold text-cream">{t("Min 25 kg", "कम से कम 25 किलो")}</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-4">
                  <Ticks title={t("Key features", "मुख्य ख़ूबियाँ")} items={hi ? g.featuresHi : g.features} />
                  <Ticks title={t("Ideal for", "किनके लिए सही")} items={hi ? g.idealForHi : g.idealFor} />
                </div>
                <div className="mt-auto pt-6">
                  <QuoteButton grade={g.name} className="btn btn-primary w-full">
                    {t("Request a quote", "कोटेशन माँगें")} →
                  </QuoteButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {bulk.length > 0 && (
        <section className="shell py-6" id="packs">
          <h2 className="text-4xl font-semibold text-cream">{t("Order bulk packs online", "थोक पैक ऑनलाइन ऑर्डर करें")}</h2>
          <p className="mt-2 text-muted">
            {t("Shipping is included in the price of 5 kg and 10 kg packs.", "5 किलो और 10 किलो के पैक के दाम में डिलीवरी शामिल है।")}
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bulk.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} t={t} />
            ))}
          </div>
        </section>
      )}

      {/* ---------- Quote form ---------- */}
      <section className="mt-14 scroll-mt-28 bg-gold-soft/35 py-16" id="quote">
        <div className="shell">
          <div className="max-w-2xl" data-reveal>
            <p className="eyebrow">{t("25 kg and above", "25 किलो और उससे ज़्यादा")}</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">{t("Request a quote", "कोटेशन माँगें")}</h2>
            <p className="mt-4 leading-relaxed text-muted">
              {t(
                "Makhana prices move with the season and the harvest, so we quote larger orders individually. Share the grade, quantity and your city and we will come back with a price and delivery time.",
                "मखाने के दाम मौसम और फ़सल के साथ बदलते रहते हैं, इसलिए बड़े ऑर्डर का कोटेशन हम अलग-अलग देते हैं। ग्रेड, मात्रा और अपना शहर बताइए, हम दाम और डिलीवरी का समय बताएँगे।"
              )}
            </p>
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_0.9fr] lg:items-start">
            <QuoteForm />
            <div className="grid gap-6">
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-cream">{hi ? <>{site.name} से ऑर्डर क्यों करें?</> : <>Why order from {site.name}?</>}</h3>
                <ul className="mt-4 space-y-2.5 text-[0.95rem] text-ink">
                  {[
                    ["Minimum order 25 kg", "कम से कम 25 किलो का ऑर्डर"],
                    ["Hand-sorted grades", "हाथ से छाँटे गए ग्रेड"],
                    ["GST invoice on request", "माँगने पर GST बिल"],
                    ["Private-label packing for regular orders", "नियमित ऑर्डर पर आपके अपने ब्रांड की पैकिंग"],
                    ["Delivery across India", "पूरे भारत में डिलीवरी"],
                  ].map(([en, hiText]) => (
                    <li key={en} className="flex items-start gap-2.5">
                      <CheckIcon width={16} height={16} strokeWidth={3} className="mt-1 shrink-0 text-leaf" />
                      {t(en, hiText)}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-cream">{t("Want to try first?", "पहले आज़माना चाहते हैं?")}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {hi ? (
                    <>
                      थोक ऑर्डर देने से पहले सैंपल के तौर पर{" "}
                      <Link href="/shop?c=raw" className="font-semibold text-cream underline decoration-gold decoration-2 underline-offset-4">
                        कच्चे मखाने
                      </Link>{" "}
                      की रेंज से एक छोटा पैक ऑर्डर करें।
                    </>
                  ) : (
                    <>
                      Order a small pack from the{" "}
                      <Link href="/shop?c=raw" className="font-semibold text-cream underline decoration-gold decoration-2 underline-offset-4">
                        raw makhana
                      </Link>{" "}
                      range as a sample before you place a bulk order.
                    </>
                  )}
                </p>
                {(site.phone || site.email) && (
                  <dl className="mt-4 space-y-1.5 text-sm">
                    {site.phone && (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-cream">{t("Phone", "फ़ोन")}</dt>
                        <dd><a href={`tel:${site.phone}`}>{site.phone}</a></dd>
                      </div>
                    )}
                    {site.email && (
                      <div className="flex gap-2">
                        <dt className="font-semibold text-cream">{t("Email", "ईमेल")}</dt>
                        <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
                      </div>
                    )}
                  </dl>
                )}
                {site.whatsapp && (
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-5">
                    {t("Chat on WhatsApp", "WhatsApp पर बात करें")}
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
