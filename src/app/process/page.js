import Link from "next/link";
import ProcessArt from "@/components/ProcessArt";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import { MithilaMotif } from "@/components/MithilaArt";
import { processSteps, stepPhoto } from "@/lib/process";
import { site } from "@/lib/site";
import Vine from "@/components/Vine";

export const metadata = {
  title: "How makhana is made",
  description: "From the ponds of Mithila to your door: the twelve hands-on steps that turn a hard black seed into phool makhana.",
};

const goodness = [
  { title: "Plant protein", text: "A light snack that still carries protein." },
  { title: "Low in fat", text: "Airy and roasted, never deep fried." },
  { title: "Gluten-free", text: "Naturally gluten-free and vegetarian." },
  { title: "Natural minerals", text: "A source of magnesium, potassium and calcium." },
  { title: "Fibre", text: "Contains dietary fibre." },
  { title: "Fasting food", text: "A traditional vrat food across India." },
];

const care = [
  "Collected by experienced farmers",
  "Traditional roasting and hand popping",
  "Single ingredient in raw packs, nothing added",
  "Checked by hand at every stage",
  "Sorted by size before packing",
  "Sealed in food-grade pouches",
];

export default function ProcessPage() {
  return (
    <>
      {/* ---------- Meet makhana ---------- */}
      <section className="bg-pond text-cream">
        <div className="pond-texture">
          {/* Text in the middle, a climbing vine on each side (small screens: text only). */}
          <div className="shell grid items-center gap-6 py-12 text-center sm:py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)_minmax(0,1fr)]">
            <Vine dark className="mx-auto hidden w-full max-w-[210px] md:block" />
            <div>
              <p className="eyebrow !text-gold">Meet makhana</p>
              <h1 className="mx-auto mt-3 max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl">More than a snack.</h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-cream/75">
                Makhana, also called fox nut or phool makhana, is the seed of a prickly water lily that grows in the ponds of {site.origin}. Every puff you eat has passed through many pairs of hands. This is how it is made.
              </p>
            </div>
            <Vine dark flip className="mx-auto hidden w-full max-w-[210px] md:block" />
          </div>
        </div>
        <div className="mithila-band" />
      </section>

      {/* ---------- Why makhana ---------- */}
      <section className="shell py-16">
        <div className="text-center" data-reveal>
          <p className="eyebrow">Why makhana</p>
          <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">The goodness in every puff</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {goodness.map((g, i) => (
            <div key={g.title} className="card flex items-start gap-4 p-5" data-reveal style={{ "--d": `${(i % 3) * 0.08}s` }}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pond text-gold">
                <CheckIcon width={20} height={20} strokeWidth={2.6} />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-cream">{g.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{g.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Twelve steps ---------- */}
      <section className="shell pb-8">
        <div className="flex items-end justify-between gap-6" data-reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">How it is made</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">From pond to puff</h2>
            <p className="mt-4 leading-relaxed text-muted">Twelve steps, most of them done by hand, the way it has been done in Mithila for generations.</p>
          </div>
          <MithilaMotif kind="fish" className="hidden h-16 w-auto shrink-0 sm:block" />
        </div>

        <ol className="mt-10 space-y-6">
          {processSteps.map((s, i) => {
            const photo = stepPhoto(s.n);
            return (
              <li key={s.n} className="card grid items-center gap-6 overflow-hidden p-5 sm:p-7 md:grid-cols-2 md:gap-12" data-reveal>
                <div className={`pack-card overflow-hidden rounded-[1.4rem] shadow-[0_24px_50px_-30px_rgba(15,59,46,0.6)] ${i % 2 ? "md:order-2" : ""}`}>
                  {photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo} alt={s.title} loading="lazy" className="block aspect-[4/3] w-full object-cover" />
                  ) : (
                    <ProcessArt kind={s.art} label={`Drawing: ${s.title}`} className="block w-full" />
                  )}
                </div>
                <div className="relative">
                  <span className="font-display text-7xl font-semibold leading-none text-gold/50 sm:text-8xl">{s.n}</span>
                  <h3 className="mt-3 text-3xl font-semibold text-cream">{s.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* ---------- Care ---------- */}
      <section className="shell py-14">
        <div className="grid gap-8 rounded-[2rem] border border-line bg-paper p-8 sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center" data-reveal="zoom">
          <div>
            <p className="eyebrow">Care at every step</p>
            <h2 className="mt-2 text-4xl font-semibold text-cream">What we check before it reaches you.</h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {care.map((c) => (
              <li key={c} className="flex items-start gap-3 text-[0.95rem] text-ink">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-leaf text-white">
                  <CheckIcon width={14} height={14} strokeWidth={3} />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="shell pb-20">
        <div className="pond-texture rounded-[2rem] bg-pond-deep px-8 py-12 text-center text-cream sm:py-16" data-reveal="zoom">
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold sm:text-5xl">Taste what all that handwork makes.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn btn-gold">
              Shop makhana <ArrowIcon width={18} height={18} />
            </Link>
            <Link href="/wholesale#quote" className="btn btn-light">
              Request a bulk quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
