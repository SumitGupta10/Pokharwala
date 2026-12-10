import Link from "next/link";
import GradeGuide from "@/components/GradeGuide";
import { MithilaScene } from "@/components/MithilaArt";
import { Puff } from "@/components/PackArt";
import { ArrowIcon } from "@/components/Icons";
import { site } from "@/lib/site";
import Mural from "@/components/Mural";

export const metadata = {
  title: "Our story",
  description: "Why we started Pokharwala, and how phool makhana is grown, popped and graded in Mithila, Bihar.",
};

export default function AboutPage() {
  return (
    <>
      <section className="shell pb-6 pt-12 sm:pt-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_0.7fr]">
          <div>
        <p className="eyebrow">Our story</p>
        <h1 className="mt-2 max-w-4xl text-5xl font-semibold leading-[1.05] text-cream sm:text-6xl">
          Most of India&apos;s makhana grows within a few hours of our door.
        </h1>
          </div>
          <Mural kind="lotus" className="mx-auto w-full max-w-[240px] sm:max-w-[300px] lg:max-w-[340px]" />
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-lg leading-relaxed text-ink/85">
            <p>
              We work in the heart of Mithila, around Madhubani and Darbhanga. This is pond country. For generations, families here have grown the prickly water lily, dived for its seeds and popped them by hand into the white puffs the rest of India calls phool makhana.
            </p>
            <p>
              By the time that makhana reaches a shop shelf in a big city, it has usually passed through several traders, and nobody can tell you which grade is inside the pack. We started {site.name} to shorten that chain: buy close to the pond, sort it properly, pack it here and send it straight to you.
            </p>
            <p>
              We are a small business, and we want to stay honest about it. You get the grade you paid for, a fair price, and a real person in Mithila who answers when you call.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] bg-pond p-8 text-cream">
            <p className="eyebrow !text-gold">What we promise</p>
            <ul className="mt-5 space-y-4 text-[1.02rem] leading-relaxed">
              <li><strong className="text-gold">True to grade.</strong> A 5 Suta pack contains 5 Suta makhana.</li>
              <li><strong className="text-gold">Nothing added</strong> to raw makhana. No polish, no bleach.</li>
              <li><strong className="text-gold">Roasted, never fried</strong> for every flavoured pack.</li>
              <li><strong className="text-gold">Clear prices.</strong> What you see at checkout is what you pay.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="shell pt-14">
        <div className="overflow-hidden rounded-[1.6rem] shadow-[0_30px_60px_-40px_rgba(15,59,46,0.6)]">
          <MithilaScene className="block h-64 w-full sm:h-auto" />
        </div>
        <p className="mt-4 text-center text-sm text-muted">
          Fish, peacocks and lotus in the style of Mithila painting, the folk art of the villages where makhana grows.
        </p>
      </section>

      <section className="mt-14 bg-pond text-cream">
        <div className="mithila-band flip" />
        <div className="pond-texture">
          <div className="shell py-16">
            <p className="eyebrow !text-gold">Grading</p>
            <h2 className="mt-2 text-4xl font-semibold sm:text-5xl">How makhana is sized</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-cream/75">
              Popped makhana is passed through sieves measured in suta, roughly 3 mm each. The grade tells you the size of the puff, not the taste.
            </p>
            <div className="mt-10">
              <GradeGuide />
            </div>
          </div>
        </div>
        <div className="mithila-band" />
      </section>

      <section className="shell py-16 text-center">
        <h2 className="text-4xl font-semibold text-cream">Taste what Mithila grows.</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">
            Shop makhana <ArrowIcon width={18} height={18} />
          </Link>
          <Link href="/contact" className="btn btn-ghost">Talk to us</Link>
        </div>
      </section>
    </>
  );
}
