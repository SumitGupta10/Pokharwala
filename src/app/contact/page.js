import EnquiryForm from "@/components/EnquiryForm";
import { site } from "@/lib/site";
import Mural from "@/components/Mural";

export const metadata = {
  title: "Contact us",
  description: "Get in touch with Pokharwala for order help, product questions and wholesale supply.",
};

export default function ContactPage() {
  return (
    <div className="shell grid gap-10 pb-10 pt-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="eyebrow">We are here to help</p>
        <h1 className="mt-2 text-5xl font-semibold text-cream">Contact us</h1>
        <p className="mt-4 leading-relaxed text-muted">
          Questions about an order, a product or delivery to your PIN code? Send us a message and we will get back to you.
        </p>

        <dl className="mt-8 space-y-5 text-[0.95rem]">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">Address</dt>
            <dd className="mt-1 text-ink">{site.name}<br />{site.address}</dd>
          </div>
          {site.phone && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">Phone</dt>
              <dd className="mt-1"><a className="font-semibold text-cream" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></dd>
            </div>
          )}
          {site.whatsapp && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">WhatsApp</dt>
              <dd className="mt-1"><a className="font-semibold text-cream underline decoration-gold decoration-2 underline-offset-4" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></dd>
            </div>
          )}
          {site.email && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">Email</dt>
              <dd className="mt-1"><a className="font-semibold text-cream" href={`mailto:${site.email}`}>{site.email}</a></dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">Hours</dt>
            <dd className="mt-1 text-ink">Monday to Saturday, 10 am to 6 pm</dd>
          </div>
        </dl>
        <Mural kind="peacock" className="mt-10 w-full max-w-[230px] sm:max-w-[280px]" />
      </div>
      <EnquiryForm type="contact" />
    </div>
  );
}
