import Link from "next/link";
import GradeGuide from "@/components/GradeGuide";
import { MithilaScene } from "@/components/MithilaArt";
import { Puff } from "@/components/PackArt";
import { ArrowIcon } from "@/components/Icons";
import { site } from "@/lib/site";
import Mural from "@/components/Mural";
import { getT } from "@/lib/lang";

export async function generateMetadata() {
  const { t } = await getT();
  return {
    title: t("Our story", "हमारी कहानी"),
    description: t(
      "Why we started Pokharwala, and how phool makhana is grown, popped and graded in Mithila, Bihar.",
      "हमने Pokharwala क्यों शुरू किया, और मिथिला, बिहार में फूल मखाना कैसे उगाया, फोड़ा और ग्रेड किया जाता है।"
    ),
  };
}

export default async function AboutPage() {
  const { lang, t } = await getT();
  return (
    <>
      <section className="shell pb-6 pt-12 sm:pt-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_0.7fr]">
          <div>
        <p className="eyebrow">{t("Our story", "हमारी कहानी")}</p>
        <h1 className="mt-2 max-w-4xl text-5xl font-semibold leading-[1.05] text-cream sm:text-6xl">
          {t("Most of India's makhana grows within a few hours of our door.", "भारत का ज़्यादातर मखाना हमारे दरवाज़े से कुछ ही घंटों की दूरी पर उगता है।")}
        </h1>
          </div>
          <Mural kind="lotus" className="mx-auto w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[340px]" />
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-lg leading-relaxed text-ink/85">
            <p>
              {t(
                "We work in the heart of Mithila, around Madhubani and Darbhanga. This is pond country. For generations, families here have grown the prickly water lily, dived for its seeds and popped them by hand into the white puffs the rest of India calls phool makhana.",
                "हम मिथिला के बीचों-बीच, मधुबनी और दरभंगा के आसपास काम करते हैं। यह पोखरों का इलाका है। यहाँ के परिवार पीढ़ियों से कांटेदार जल-कुमुदिनी उगाते आए हैं, उसके बीजों के लिए गोता लगाते हैं और उन्हें हाथ से फोड़कर वे सफ़ेद दाने बनाते हैं जिन्हें बाकी भारत फूल मखाना कहता है।"
              )}
            </p>
            <p>
              {t(
                `By the time that makhana reaches a shop shelf in a big city, it has usually passed through several traders, and nobody can tell you which grade is inside the pack. We started ${site.name} to shorten that chain: buy close to the pond, sort it properly, pack it here and send it straight to you.`,
                `बड़े शहर की किसी दुकान की शेल्फ़ तक पहुँचते-पहुँचते वह मखाना आमतौर पर कई व्यापारियों के हाथों से गुज़र चुका होता है, और कोई नहीं बता पाता कि पैक के अंदर कौन सा ग्रेड है। हमने ${site.name} इसी कड़ी को छोटा करने के लिए शुरू किया: पोखर के पास से खरीदो, ठीक से छाँटो, यहीं पैक करो और सीधे आपको भेजो।`
              )}
            </p>
            <p>
              {t(
                "We are a small business, and we want to stay honest about it. You get the grade you paid for, a fair price, and a real person in Mithila who answers when you call.",
                "हम एक छोटा कारोबार हैं, और इस बारे में ईमानदार रहना चाहते हैं। आपको वही ग्रेड मिलेगा जिसके पैसे आपने दिए, सही दाम मिलेगा, और मिथिला में एक असली इंसान जो आपके फ़ोन करने पर जवाब देगा।"
              )}
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-pond p-8 text-cream">
            <p className="eyebrow !text-gold">{t("What we promise", "हमारा वादा")}</p>
            <ul className="mt-5 space-y-4 text-[1.02rem] leading-relaxed">
              {lang === "hi" ? (
                <>
                  <li><strong className="text-gold">ग्रेड में सच्चाई।</strong> 5 सूता के पैक में 5 सूता मखाना ही होता है।</li>
                  <li>कच्चे मखाने में <strong className="text-gold">कुछ भी मिलाया नहीं</strong>। न पॉलिश, न ब्लीच।</li>
                  <li>हर फ्लेवर वाला पैक <strong className="text-gold">भुना हुआ, कभी तला नहीं</strong>।</li>
                  <li><strong className="text-gold">साफ़ दाम।</strong> चेकआउट पर जो दिखे, वही आप चुकाते हैं।</li>
                </>
              ) : (
                <>
                  <li><strong className="text-gold">True to grade.</strong> A 5 Suta pack contains 5 Suta makhana.</li>
                  <li><strong className="text-gold">Nothing added</strong> to raw makhana. No polish, no bleach.</li>
                  <li><strong className="text-gold">Roasted, never fried</strong> for every flavoured pack.</li>
                  <li><strong className="text-gold">Clear prices.</strong> What you see at checkout is what you pay.</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </section>

      <section className="shell pt-14">
        <div className="overflow-hidden rounded-[1.6rem] shadow-[0_30px_60px_-40px_rgba(15,59,46,0.6)]">
          <MithilaScene className="block h-64 w-full sm:h-auto" />
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          {t(
            "Fish, peacocks and lotus in the style of Mithila painting, the folk art of the villages where makhana grows.",
            "मिथिला पेंटिंग की शैली में मछली, मोर और कमल, उन गाँवों की लोक कला जहाँ मखाना उगता है।"
          )}
        </p>
      </section>

      <section className="mt-14 bg-pond text-cream">
        <div className="mithila-band flip" />
        <div className="pond-texture">
          <div className="shell py-16">
            <p className="eyebrow !text-gold">{t("Grading", "ग्रेडिंग")}</p>
            <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">{t("How makhana is sized", "मखाने का आकार कैसे नापा जाता है")}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-cream/75">
              {t(
                "Popped makhana is passed through sieves measured in suta, roughly 3 mm each. The grade tells you the size of the puff, not the taste.",
                "फूटे मखाने को सूता के नाप वाली छलनियों से गुज़ारा जाता है, हर सूता लगभग 3 मिमी। ग्रेड मखाने का आकार बताता है, स्वाद नहीं।"
              )}
            </p>
            <div className="mt-10">
              <GradeGuide />
            </div>
          </div>
        </div>
        <div className="mithila-band" />
      </section>

      <section className="shell py-16 text-center">
        <h2 className="text-4xl font-semibold text-cream">{t("Taste what Mithila grows.", "मिथिला की उपज का स्वाद लीजिए।")}</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">
            {t("Shop makhana", "मखाना खरीदें")} <ArrowIcon width={18} height={18} />
          </Link>
          <Link href="/contact" className="btn btn-ghost">{t("Talk to us", "हमसे बात करें")}</Link>
        </div>
      </section>
    </>
  );
}
