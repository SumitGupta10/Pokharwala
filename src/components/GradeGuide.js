import Link from "next/link";
import { PuffShape } from "./PackArt";

const grades = [
  {
    suta: "4 Suta",
    size: "13-15 mm",
    name: "Classic",
    use: "Daily roasting, namkeen, sabzi",
    r: 22,
    href: "/product/classic-phool-makhana-4-suta",
  },
  {
    suta: "5 Suta",
    size: "16-18 mm",
    name: "Premium",
    use: "Snacking, guests, flavoured roasting",
    r: 28,
    href: "/product/premium-phool-makhana-5-suta",
  },
  {
    suta: "6 Suta",
    size: "19 mm +",
    name: "Jumbo",
    use: "Gifting, festive cooking",
    r: 35,
    href: "/product/jumbo-phool-makhana-6-suta",
  },
];

// Explains makhana grading by showing the three sizes side by side, to scale.
export default function GradeGuide() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {grades.map((g) => (
        <Link
          key={g.suta}
          href={g.href}
          className="group rounded-[1.6rem] border border-cream/15 bg-cream/[0.06] p-6 transition-colors hover:bg-cream/[0.11]"
        >
          <div className="flex h-24 items-end">
            <svg width={g.r * 2 + 8} height={g.r * 2 + 8} viewBox={`${-g.r - 4} ${-g.r - 4} ${g.r * 2 + 8} ${g.r * 2 + 8}`} aria-hidden="true">
              <PuffShape r={g.r} rotate={20} />
            </svg>
            <span className="mb-2 ml-3 border-l border-dashed border-cream/40 pl-3 text-sm font-semibold text-gold">{g.size}</span>
          </div>
          <p className="mt-5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-gold">{g.suta}</p>
          <h3 className="mt-1 text-2xl font-semibold text-cream">{g.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-cream/70">{g.use}</p>
          <p className="mt-4 text-sm font-semibold text-cream underline decoration-gold decoration-2 underline-offset-4 group-hover:text-gold">
            See packs
          </p>
        </Link>
      ))}
    </div>
  );
}
