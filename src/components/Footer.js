"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo, HandIcon } from "./Icons";
import { categories, site } from "@/lib/site";

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="mt-24 bg-pond-deep text-cream">
      <div className="mithila-band" />
      <div className="pond-texture">
        <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              Phool makhana from the ponds of Mithila, sorted and packed in Bihar, and delivered to homes and businesses across India.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-cream/20 px-3.5 py-1.5 text-xs font-semibold text-cream/80">
              <HandIcon width={14} height={14} /> Cash on delivery across India
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-gold" style={{ fontFamily: "var(--font-sans)" }}>
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={`/shop?c=${c.id}`} className="hover:text-cream">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-gold" style={{ fontFamily: "var(--font-sans)" }}>
              Help
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              <li><Link href="/track" className="hover:text-cream">Track your order</Link></li>
              <li><Link href="/wholesale" className="hover:text-cream">Bulk & wholesale</Link></li>
              <li><Link href="/process" className="hover:text-cream">How makhana is made</Link></li>
              <li><Link href="/contact" className="hover:text-cream">Contact us</Link></li>
              <li><Link href="/policies/shipping" className="hover:text-cream">Shipping policy</Link></li>
              <li><Link href="/policies/refunds" className="hover:text-cream">Returns & refunds</Link></li>
              <li><Link href="/policies/privacy" className="hover:text-cream">Privacy policy</Link></li>
              <li><Link href="/policies/terms" className="hover:text-cream">Terms & conditions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-gold" style={{ fontFamily: "var(--font-sans)" }}>
              Reach us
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
                  <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-cream">WhatsApp us</a>
                </li>
              )}
              {site.email && (
                <li>
                  <a href={`mailto:${site.email}`} className="hover:text-cream">{site.email}</a>
                </li>
              )}
              {site.fssai && <li className="pt-2 text-cream/60">FSSAI Lic. No. {site.fssai}</li>}
              {site.gstin && <li className="text-cream/60">GSTIN {site.gstin}</li>}
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10">
          <div className="shell flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/55 sm:flex-row">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <p>Cash on delivery · No advance payment</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
