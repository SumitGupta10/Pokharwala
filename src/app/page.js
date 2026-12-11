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
import { getT } from "@/lib/lang";
import { localizeCategory, localizeProducts } from "@/lib/catalog-hi";

export const dynamic = "force-dynamic";

const dispatchHi = shipping.dispatchDays.replace("working days", "कार्य दिवस");
const deliveryHi = shipping.deliveryDays.replace("working days", "कार्य दिवस");

const promises = [
  {
    icon: LeafIcon,
    title: "Straight from Mithila",
    titleHi: "सीधे मिथिला से",
    text: "Sourced from makhana ponds around Madhubani and Darbhanga.",
    textHi: "मधुबनी और दरभंगा के आसपास के मखाना पोखरों से लाया गया।",
  },
  {
    icon: HandIcon,
    title: "Sorted by hand",
    titleHi: "हाथ से छँटाई",
    text: "Graded by size, with broken and unpopped pieces taken out.",
    textHi: "आकार के हिसाब से ग्रेड किया गया, टूटे और बिना फूले दाने निकाल दिए गए।",
  },
  {
    icon: ShieldIcon,
    title: "Cash on delivery",
    titleHi: "कैश ऑन डिलीवरी",
    text: "No advance payment. Pay in cash when the parcel reaches your door.",
    textHi: "कोई एडवांस भुगतान नहीं। पार्सल आपके दरवाज़े पर पहुँचे, तब नकद दीजिए।",
  },
  {
    icon: TruckIcon,
    title: "Tracked delivery",
    titleHi: "ट्रैक होने वाली डिलीवरी",
    text: `Dispatched in ${shipping.dispatchDays}, with a tracking number for every order.`,
    textHi: `${dispatchHi} में भेजा जाता है, हर ऑर्डर के साथ ट्रैकिंग नंबर।`,
  },
];

const steps = [
  {
    n: "01",
    title: "Harvested from the pond",
    titleHi: "पोखर से निकाला गया",
    text: "Farmers dive for the seeds of the prickly water lily that settle on the pond bed, the way it has been done in Mithila for generations.",
    textHi: "किसान पोखर की तली में बैठे कांटेदार जल-कुमुदिनी के बीजों के लिए गोता लगाते हैं, जैसे मिथिला में पीढ़ियों से होता आया है।",
  },
  {
    n: "02",
    title: "Dried, roasted and popped",
    titleHi: "सुखाया, भूना और फोड़ा गया",
    text: "Seeds are sun-dried, roasted in iron pans and struck by hand so the white puff bursts out of its black shell.",
    textHi: "बीजों को धूप में सुखाकर लोहे की कड़ाही में भूना जाता है और हाथ से पीटा जाता है, ताकि सफ़ेद मखाना काले छिलके से फूटकर निकले।",
  },
  {
    n: "03",
    title: "Graded by size",
    titleHi: "आकार से ग्रेडिंग",
    text: "Puffs pass through sieves measured in suta, then are checked by hand. Bigger and rounder means a higher grade.",
    textHi: "मखाने सूता के नाप वाली छलनियों से गुज़रते हैं, फिर हाथ से जाँचे जाते हैं। जितना बड़ा और गोल, उतना ऊँचा ग्रेड।",
  },
  {
    n: "04",
    title: "Packed and shipped to you",
    titleHi: "पैक करके आप तक भेजा गया",
    text: "We seal each order in food-grade pouches and hand it to the courier with a tracking number.",
    textHi: "हम हर ऑर्डर को फ़ूड-ग्रेड पाउच में सील करते हैं और ट्रैकिंग नंबर के साथ कूरियर को सौंपते हैं।",
  },
];

const faqs = [
  {
    q: "What do 4 Suta, 5 Suta and 6 Suta mean?",
    qHi: "4 सूता, 5 सूता और 6 सूता का क्या मतलब है?",
    a: "Suta is the traditional unit traders in Bihar use for makhana size. One suta is about 3 mm, so 4 Suta is a medium puff, 5 Suta is large and 6 Suta is the jumbo, hand-picked grade. Taste is the same; larger grades look better and roast more evenly.",
    aHi: "सूता वह पारंपरिक नाप है जिससे बिहार के व्यापारी मखाने का आकार बताते हैं। एक सूता लगभग 3 मिमी होता है, यानी 4 सूता मध्यम मखाना, 5 सूता बड़ा और 6 सूता जंबो, हाथ से चुना ग्रेड है। स्वाद एक जैसा है; बड़े ग्रेड देखने में अच्छे लगते हैं और ज़्यादा बराबर भुनते हैं।",
  },
  {
    q: "How do I pay?",
    qHi: "भुगतान कैसे करूँ?",
    a: "All orders are cash on delivery. You pay nothing on the website. When the courier brings your parcel, hand over the order amount in cash. Please keep the exact amount ready.",
    aHi: "सभी ऑर्डर कैश ऑन डिलीवरी हैं। वेबसाइट पर आपको कुछ नहीं देना है। जब कूरियर आपका पार्सल लाए, तब ऑर्डर की रकम नकद दे दीजिए। कृपया ठीक-ठीक रकम तैयार रखें।",
  },
  {
    q: "How long does delivery take?",
    qHi: "डिलीवरी में कितना समय लगता है?",
    a: `Orders are dispatched from Bihar in ${shipping.dispatchDays}. Delivery usually takes ${shipping.deliveryDays} depending on your PIN code. You can follow your parcel on the Track Order page.`,
    aHi: `ऑर्डर बिहार से ${dispatchHi} में भेजे जाते हैं। आपके पिन कोड के हिसाब से डिलीवरी में आमतौर पर ${deliveryHi} लगते हैं। आप "ऑर्डर ट्रैक करें" पेज पर अपना पार्सल देख सकते हैं।`,
  },
  {
    q: "What is the delivery charge?",
    qHi: "डिलीवरी चार्ज कितना है?",
    a: `Delivery is free on orders above ₹${shipping.freeAbove}. Below that, a flat ₹${shipping.fee} is added at checkout. Bulk packs of 5 kg and 10 kg already include shipping.`,
    aHi: `₹${shipping.freeAbove} से ऊपर के ऑर्डर पर डिलीवरी मुफ़्त है। इससे कम पर चेकआउट में ₹${shipping.fee} जुड़ते हैं। 5 किलो और 10 किलो के थोक पैक में शिपिंग पहले से शामिल है।`,
  },
  {
    q: "How should I store makhana?",
    qHi: "मखाना कैसे रखें?",
    a: "Keep it in an airtight container away from moisture. Raw makhana stays good for months. If it ever turns soft, dry-roast it on a low flame for a few minutes and it becomes crisp again.",
    aHi: "इसे नमी से दूर, हवाबंद डिब्बे में रखें। कच्चा मखाना महीनों तक अच्छा रहता है। अगर कभी नरम हो जाए, तो धीमी आँच पर कुछ मिनट सूखा भून लें, फिर से कुरकुरा हो जाएगा।",
  },
  {
    q: "Do you supply shops, caterers and brands?",
    qHi: "क्या आप दुकानों, कैटरर्स और ब्रांड्स को सप्लाई करते हैं?",
    a: "Yes. 5 kg and 10 kg packs can be ordered directly on this site. For 25 kg and above, or regular monthly supply, send us a wholesale enquiry and we will share a quote.",
    aHi: "हाँ। 5 किलो और 10 किलो के पैक इसी साइट पर सीधे ऑर्डर किए जा सकते हैं। 25 किलो या उससे ज़्यादा, या हर महीने की नियमित सप्लाई के लिए, हमें थोक पूछताछ भेजें और हम दाम बताएँगे।",
  },
];

const categoryTags = {
  raw: ["4 · 5 · 6 Suta", "4 · 5 · 6 सूता"],
  roasted: ["Ready to eat", "तुरंत खाने के लिए"],
  kitchen: ["For cooking", "पकाने के लिए"],
  gifting: ["Festive boxes", "त्योहारी डिब्बे"],
  bulk: ["5 kg & 10 kg", "5 किलो और 10 किलो"],
};

const marquee = [
  ["Raw phool makhana", "कच्चा फूल मखाना"],
  ["Desi ghee roasted", "देसी घी में भुना"],
  ["Peri peri", "पेरी पेरी"],
  ["Gur caramel", "गुड़ कैरेमल"],
  ["Makhana powder", "मखाना पाउडर"],
  ["Kheer cut", "खीर कट"],
  ["Gift boxes", "गिफ़्ट बॉक्स"],
  ["5 kg & 10 kg sacks", "5 किलो और 10 किलो की बोरियाँ"],
  ["Pudina chatpata", "पुदीना चटपटा"],
  ["Cream & onion", "क्रीम और अनियन"],
];

const benefits = [
  ["Plant protein in every handful", "हर मुट्ठी में पौधों से मिलने वाला प्रोटीन"],
  ["Very low in fat when dry-roasted", "सूखा भूनने पर बहुत कम फ़ैट"],
  ["Naturally gluten-free", "प्राकृतिक रूप से ग्लूटेन-फ़्री"],
  ["Vrat and upvas friendly", "व्रत और उपवास के लिए उपयुक्त"],
];

const nutrition = [
  ["Energy", "about 350 kcal", "ऊर्जा", "लगभग 350 kcal"],
  ["Protein", "about 9.7 g", "प्रोटीन", "लगभग 9.7 ग्राम"],
  ["Carbohydrate", "about 77 g", "कार्बोहाइड्रेट", "लगभग 77 ग्राम"],
  ["Fat", "under 1 g", "फ़ैट", "1 ग्राम से कम"],
];

// Each room has its own door colour.
const doorColours = {
  raw: "#0f3b2e",
  roasted: "#b8532a",
  kitchen: "#8a6a2c",
  gifting: "#b0405f",
  bulk: "#1f6f7a",
};

export default async function HomePage() {
  const { lang, t } = await getT();
  const products = localizeProducts(await getProducts(), lang);
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="pond-texture relative overflow-hidden bg-pond-deep">
        <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-gold/20 blur-3xl" />
        <div className="shell grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pb-24 lg:pt-16">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-1.5 text-[0.78rem] font-semibold text-cream">
              <span className="h-2 w-2 rounded-full bg-lotus" /> {t(`Farm-direct from ${site.origin}`, `सीधे खेत से, ${site.origin.replace("Mithila", "मिथिला").replace("Bihar", "बिहार")}`)}
            </p>
            <h1 className="rise d1 mt-6 text-[2.7rem] font-semibold leading-[1.04] text-cream sm:text-6xl lg:text-[4.4rem]">
              {lang === "hi" ? (
                <>
                  मखाना, <em className="font-medium italic text-leaf">मिथिला के पोखरों</em> से आपके दरवाज़े तक।
                </>
              ) : (
                <>
                  Makhana, from the <em className="font-medium italic text-leaf">ponds of Mithila</em> to your door.
                </>
              )}
            </h1>
            <p className="rise d2 mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {t(
                "Hand-sorted phool makhana in every grade, slow-roasted flavours, kitchen packs and bulk sacks. Packed in Mithila and delivered anywhere in India.",
                "हर ग्रेड का हाथ से छाँटा फूल मखाना, धीमी आँच पर भुने फ्लेवर, रसोई के पैक और थोक बोरियाँ। मिथिला में पैक होकर पूरे भारत में कहीं भी डिलीवरी।"
              )}
            </p>
            <div className="rise d3 mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary">
                {t("Shop makhana", "मखाना खरीदें")} <ArrowIcon width={18} height={18} />
              </Link>
              <Link href="/wholesale" className="btn btn-ghost">
                {t("Bulk & wholesale", "थोक ऑर्डर")}
              </Link>
            </div>
            <dl className="rise d3 mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
              <div>
                <dt className="text-xs font-medium text-muted">{t("Grades", "ग्रेड")}</dt>
                <dd className="font-display text-base font-semibold text-cream sm:text-xl">{t("4 · 5 · 6 Suta", "4 · 5 · 6 सूता")}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">{t("Free delivery", "मुफ़्त डिलीवरी")}</dt>
                <dd className="font-display text-base font-semibold text-cream sm:text-xl">{t(`Above ₹${shipping.freeAbove}`, `₹${shipping.freeAbove} से ऊपर`)}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-muted">{t("Payment", "भुगतान")}</dt>
                <dd className="font-display text-base font-semibold text-cream sm:text-xl">{t("Cash on delivery", "कैश ऑन डिलीवरी")}</dd>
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
              {marquee.map(([en, hi]) => (
                <span key={en} className="flex items-center gap-5 pr-5 font-display text-lg italic text-cream/80">
                  {t(en, hi)} <span className="h-2 w-2 rotate-45 bg-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Promises ---------- */}
      <section className="shell py-14">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(({ icon: Icon, title, titleHi, text, textHi }, i) => (
            <div key={title} className="card flex gap-4 p-5" data-reveal style={{ "--d": `${i * 0.08}s` }}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-pond text-gold">
                <Icon />
              </span>
              <div>
                <h3 className="text-base font-semibold text-cream" style={{ fontFamily: "var(--font-sans)", letterSpacing: 0 }}>
                  {t(title, titleHi)}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{t(text, textHi)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Categories: one doorway per room ---------- */}
      <section className="shell py-10">
        <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
          <div>
            <p className="eyebrow">{t("Rooms of the house", "घर के कमरे")}</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">{t("Pick a door", "एक दरवाज़ा चुनिए")}</h2>
            <p className="mt-3 max-w-xl text-muted">{t("Every kind of makhana has its own room. Open a door and step in.", "हर तरह के मखाने का अपना कमरा है। दरवाज़ा खोलिए और अंदर आइए।")}</p>
          </div>
          <Link href="/shop" className="inline-flex items-center gap-1.5 text-sm font-bold text-cream underline decoration-gold decoration-2 underline-offset-4">
            {t("View all products", "सभी प्रोडक्ट देखें")} <ArrowIcon width={16} height={16} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {categories.map((cat, i) => {
            const c = localizeCategory(cat, lang);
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
                  {categoryTags[c.id] ? t(categoryTags[c.id][0], categoryTags[c.id][1]) : t(`${items.length} products`, `${items.length} प्रोडक्ट`)}
                </span>
                <span className="mt-2 block text-sm text-muted">
                  {lang === "hi" ? (
                    <>
                      <span className="font-display text-lg font-semibold text-ink">{inr(from)}</span> से शुरू
                    </>
                  ) : (
                    <>
                      From <span className="font-display text-lg font-semibold text-ink">{inr(from)}</span>
                    </>
                  )}
                </span>
                <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-clay">
                  {t("Step in", "अंदर आइए")} <ArrowIcon width={16} height={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---------- Featured ---------- */}
      <section className="shell py-14">
        <div data-reveal>
          <p className="eyebrow">{t("Start here", "यहाँ से शुरू करें")}</p>
          <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">{t("Popular packs", "लोकप्रिय पैक")}</h2>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} t={t} />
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
              <p className="eyebrow !text-gold">{t("Know your makhana", "अपने मखाने को जानिए")}</p>
              <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">{t("Bigger puff, higher grade.", "जितना बड़ा मखाना, उतना ऊँचा ग्रेड।")}</h2>
              <p className="mt-5 max-w-md leading-relaxed text-cream/75">
                {lang === "hi" ? (
                  <>
                    बिहार में मखाने का ग्रेड <strong className="text-cream">सूता</strong> में होता है, हर सूता लगभग 3 मिमी। हम हर खेप छाँटते हैं ताकि जो पैक आप ऑर्डर करें, उसी आकार का मखाना आपको मिले। यहाँ असली नाप में दिखाया गया है।
                  </>
                ) : (
                  <>
                    In Bihar, makhana is graded in <strong className="text-cream">suta</strong>, about 3 mm each. We sort every batch so the pack you order is the size you get, shown here to scale.
                  </>
                )}
              </p>
              <Link href="/shop?c=raw" className="btn btn-gold mt-7">
                {t("Shop raw grades", "कच्चे मखाने के ग्रेड खरीदें")} <ArrowIcon width={18} height={18} />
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
            <p className="eyebrow">{t("The land it comes from", "जिस धरती से यह आता है")}</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">{t("Painted in Mithila, grown in Mithila.", "मिथिला में रंगा, मिथिला में उगा।")}</h2>
            <p className="mt-4 leading-relaxed text-muted">
              {t(
                "The same villages that grow makhana are home to Mithila painting, also called Madhubani art: bold ink lines, bright natural colours, and fish, peacocks and lotus drawn on walls for weddings and festivals. Watch one being painted below.",
                "जिन गाँवों में मखाना उगता है, वहीं मिथिला पेंटिंग का भी घर है, जिसे मधुबनी कला भी कहते हैं: स्याही की गहरी रेखाएँ, चटख प्राकृतिक रंग, और शादी-ब्याह व त्योहारों पर दीवारों पर बनी मछली, मोर और कमल। नीचे एक पेंटिंग बनते हुए देखिए।"
              )}
            </p>
          </div>
          <blockquote className="rounded-2xl border border-line bg-paper px-5 py-4 lg:max-w-xs">
            <p className="font-display text-xl font-semibold leading-snug text-cream" lang="mai">
              पग-पग पोखरि, माछ, मखान
            </p>
            <p className="mt-1.5 text-sm text-muted">
              {lang === "hi" ? (
                <>&ldquo;हर कदम पर पोखर, मछली और मखाना।&rdquo; इस धरती के बारे में एक पुरानी मैथिली कहावत।</>
              ) : (
                <>&ldquo;A pond at every step, with fish and makhana.&rdquo; An old Maithili saying about this land.</>
              )}
            </p>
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
            <p className="eyebrow">{t("Pond to pack", "पोखर से पैक तक")}</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">{t("How makhana reaches you", "मखाना आप तक कैसे पहुँचता है")}</h2>
          </div>
          <MithilaMotif kind="fish" className="hidden h-16 w-auto shrink-0 sm:block" />
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.n} className="card relative p-6" data-reveal style={{ "--d": `${i * 0.1}s` }}>
              <span className="font-display text-5xl font-semibold text-gold/70">{s.n}</span>
              <h3 className="mt-4 text-xl font-semibold text-cream">{t(s.title, s.titleHi)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(s.text, s.textHi)}</p>
            </li>
          ))}
        </ol>
        <Link href="/process" className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-cream underline decoration-gold decoration-2 underline-offset-4">
          {t("See all twelve steps, with pictures", "तस्वीरों के साथ सभी बारह चरण देखें")} <ArrowIcon width={16} height={16} />
        </Link>
      </section>

      {/* ---------- Why makhana ---------- */}
      <section className="shell">
        <div className="grid overflow-hidden rounded-[2rem] border border-line bg-paper lg:grid-cols-2" data-reveal="zoom">
          <div className="p-8 sm:p-12">
            <p className="eyebrow">{t("Why makhana", "मखाना क्यों")}</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream">{t("A light snack with real substance.", "हल्का नाश्ता, पर भरपूर पोषण।")}</h2>
            <p className="mt-4 leading-relaxed text-muted">
              {t(
                "Makhana is the popped seed of the prickly water lily. It is naturally gluten-free and very low in fat, which is why it is a staple for fasting days, tiffin boxes and evening tea.",
                "मखाना कांटेदार जल-कुमुदिनी का फूला हुआ बीज है। यह प्राकृतिक रूप से ग्लूटेन-फ़्री है और इसमें फ़ैट बहुत कम होता है, इसीलिए व्रत के दिनों, टिफ़िन और शाम की चाय में यह हमेशा रहता है।"
              )}
            </p>
            <ul className="mt-6 space-y-3 text-[0.95rem] text-ink">
              {benefits.map(([en, hi]) => (
                <li key={en} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-leaf/15 text-leaf">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m5 12.5 4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  {t(en, hi)}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-gold-soft/50 p-8 sm:p-12">
            <h3 className="text-2xl font-semibold text-cream">{t("Raw makhana, per 100 g", "कच्चा मखाना, प्रति 100 ग्राम")}</h3>
            <p className="mt-1 text-sm text-muted">{t("Approximate values. See the pack for exact figures.", "अनुमानित मात्रा। सही आँकड़ों के लिए पैक देखें।")}</p>
            <dl className="mt-6 divide-y divide-pond/15 border-y border-gold/15">
              {nutrition.map(([k, val, kHi, valHi]) => (
                <div key={k} className="flex items-baseline justify-between py-3.5">
                  <dt className="font-medium text-ink">{t(k, kHi)}</dt>
                  <dd className="font-display text-xl font-semibold text-cream">{t(val, valHi)}</dd>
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
                <BoxIcon width={16} height={16} /> {t("For shops, caterers and brands", "दुकानों, कैटरर्स और ब्रांड्स के लिए")}
              </span>
              <h2 className="mt-5 text-4xl font-semibold sm:text-5xl">{t("Need 25 kg or more?", "25 किलो या उससे ज़्यादा चाहिए?")}</h2>
              <p className="mt-4 max-w-lg leading-relaxed text-cream/75">
                {t(
                  "We supply sweet shops, kirana stores, caterers, exporters and snack brands directly from Mithila. Tell us the grade and quantity and we will send a quote.",
                  "हम मिठाई की दुकानों, किराना स्टोर, कैटरर्स, एक्सपोर्टर्स और स्नैक ब्रांड्स को सीधे मिथिला से सप्लाई करते हैं। ग्रेड और मात्रा बताइए, हम दाम भेज देंगे।"
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/wholesale" className="btn btn-gold">
                {t("Get a wholesale quote", "थोक का दाम पूछें")}
              </Link>
              <Link href="/shop?c=bulk" className="btn btn-light">
                {t("Order 5 kg / 10 kg now", "अभी 5 किलो / 10 किलो ऑर्डर करें")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="shell pb-6">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">{t("Good to know", "जानने लायक")}</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">{t("Questions, answered", "आपके सवाल, हमारे जवाब")}</h2>
            <p className="mt-4 text-muted">
              {t("Something else on your mind?", "कुछ और पूछना है?")}{" "}
              <Link href="/contact" className="font-semibold text-cream underline decoration-gold decoration-2 underline-offset-4">
                {t("Contact us", "हमसे संपर्क करें")}
              </Link>
              {t(".", "।")}
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={f.q} className="card group px-6 py-1" data-reveal style={{ "--d": `${i * 0.05}s` }}>
                <summary className="flex items-center justify-between gap-4 py-4 text-[1.05rem] font-semibold text-cream">
                  {t(f.q, f.qHi)}
                  <span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold-soft text-cream transition-transform">
                    <PlusIcon width={16} height={16} strokeWidth={2.4} />
                  </span>
                </summary>
                <p className="pb-5 pr-10 leading-relaxed text-muted">{t(f.a, f.aHi)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
