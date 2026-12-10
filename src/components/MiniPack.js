import { tones } from "@/lib/catalog";
import { Puff } from "./PackArt";

// Small coloured tile used for cart and order lines.
export default function MiniPack({ tone = "pond", size = 64 }) {
  const t = tones[tone] || tones.pond;
  return (
    <span
      className="grid shrink-0 place-items-center rounded-2xl"
      style={{ width: size, height: size, background: t.bg }}
      aria-hidden="true"
    >
      <Puff size={size * 0.5} />
    </span>
  );
}
