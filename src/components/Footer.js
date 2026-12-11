"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo, HandIcon } from "./Icons";
import { useLang } from "./LangProvider";
import { categories, site } from "@/lib/site";
import { localizeCategory } from "@/lib/catalog-hi";

export default function Footer() {
  const pathname = usePathname();
  const { lang, t } = useLang();
  if (pathname.startsWith("/admin")) return null;

  const help = [
    ["/track", "Track your order", "अपना ऑर्डर ट्रैक करें"],
    ["/wholesale", "Bulk & wholesale", "थोक ऑर्डर"],
    ["/process", "How makhana is made", "मखाना कैसे बनता है"],
    ["/contact", "Contact us", "हमसे संपर्क करें"],
    ["/policies/shipping", "Shipping policy", "शिपिंग नीति"],
    ["/policies/refunds", "Returns & refunds", "रिटर्न और रिफ़ंड"],
    ["/policies/privacy", "Privacy policy", "गोपनीयता नीति"],
    ["/policies/terms", "Terms & conditions", "नियम और शर्तें"],
  ];

  return (
    <footer className="mt-24 bg-pond-deep text-cream">
      <div className="mithila-band" />
      <div className="pond-texture">
        <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              {t(
                "Phool makhana from the ponds of Mithila, sorted and packed in Bihar, and delivered to homes and businesses across India.",
                "मिथिला के पोखरों का फूल मखाना, बिहार में छाँटकर पैक किया गया, और पूरे भारत में घरों और दुकानों तक पहुँचाया गया।"
              )}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-cream/20 px-3.5 py-1.5 text-xs font-semibold text-cream/80">
              <HandIcon width={14} height={14} /> {t("Cash on delivery across India", "पूरे भारत में कैश ऑन डिलीवरी")}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-gold" style={{ fontFamily: "var(--font-sans)" }}>
              {t("Shop", "दुकान")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/shop?c=${c.id}`} className="hover:text-cream">
                    {localizeCategory(c, lang).name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-gold" style={{ fontFamily: "var(--font-sans)" }}>
              {t("Help", "मदद")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              {help.map(([href, en, hi]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-cream">{t(en, hi)}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-gold" style={{ fontFamily: "var(--font-sans)" }}>
              {t("Reach us", "संपर्क")}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              <li>{site.address}</li>
              {site.phone && (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-cream">{site.phone}</a>
                </li>
              )}
              {site.whatsapp && (
                <li>
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
                    {t("WhatsApp us", "WhatsApp पर बात करें")}
                  </a>
                </li>
              )}
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="hover:text-cream">{site.email}</a>
                </li>
              )}
              {site.fssai && <li className="pt-2 text-cream/60">{t("FSSAI Lic. No.", "FSSAI लाइसेंस नं.")} {site.fssai}</li>}
              {site.gstin && <li className="text-cream/60">GSTIN {site.gstin}</li>}
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10">
          <div className="shell flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/55 sm:flex-row">
            <p>© {new Date().getFullYear()} {site.name}. {t("All rights reserved.", "सर्वाधिकार सुरक्षित।")}</p>
            <p>{t("Cash on delivery · No advance payment", "कैश ऑन डिलीवरी · कोई एडवांस भुगतान नहीं")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
