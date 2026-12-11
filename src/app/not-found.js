import Link from "next/link";
import { Puff } from "@/components/PackArt";
import { getT } from "@/lib/lang";

export default async function NotFound() {
  const { t } = await getT();
  return (
    <div className="shell py-28 text-center">
      <Puff size={72} className="floaty mx-auto" />
      <h1 className="mt-6 text-5xl font-semibold text-cream">{t("This page has popped off.", "यह पेज कहीं फूटकर उड़ गया।")}</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">{t("We could not find what you were looking for. The makhana is still where it should be.", "आप जो ढूँढ रहे थे, वह हमें नहीं मिला। मखाना अपनी जगह पर ही है।")}</p>
      <Link href="/shop" className="btn btn-primary mt-8">{t("Go to the shop", "दुकान पर जाएँ")}</Link>
    </div>
  );
}
