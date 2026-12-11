import EnquiryForm from "@/components/EnquiryForm";
import { site } from "@/lib/site";
import { getT } from "@/lib/lang";
import Mural from "@/components/Mural";

export async function generateMetadata() {
  const { t } = await getT();
  return {
    title: t("Contact us", "हमसे संपर्क करें"),
    description: t(
      "Get in touch with Pokharwala for order help, product questions and wholesale supply.",
      "ऑर्डर में मदद, उत्पाद से जुड़े सवालों और थोक सप्लाई के लिए Pokharwala से संपर्क करें।"
    ),
  };
}

export default async function ContactPage() {
  const { t } = await getT();
  return (
    <div className="shell grid gap-10 pb-10 pt-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p className="eyebrow">{t("We are here to help", "हम मदद के लिए यहाँ हैं")}</p>
        <h1 className="mt-2 text-5xl font-semibold text-cream">{t("Contact us", "हमसे संपर्क करें")}</h1>
        <p className="mt-4 leading-relaxed text-muted">
          {t(
            "Questions about an order, a product or delivery to your PIN code? Send us a message and we will get back to you.",
            "ऑर्डर, किसी उत्पाद या अपने पिन कोड पर डिलीवरी के बारे में कोई सवाल है? हमें संदेश भेजिए, हम आपसे संपर्क करेंगे।"
          )}
        </p>

        <dl className="mt-8 space-y-5 text-[0.95rem]">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">{t("Address", "पता")}</dt>
            <dd className="mt-1 text-ink">{site.name}<br />{site.address}</dd>
          </div>
          {site.phone && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">{t("Phone", "फ़ोन")}</dt>
              <dd className="mt-1"><a className="font-semibold text-cream" href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></dd>
            </div>
          )}
          {site.whatsapp && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">WhatsApp</dt>
              <dd className="mt-1"><a className="font-semibold text-cream underline decoration-gold decoration-2 underline-offset-4" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">{t("Message us on WhatsApp", "WhatsApp पर हमें संदेश भेजें")}</a></dd>
            </div>
          )}
          {site.email && (
            <div>
              <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">{t("Email", "ईमेल")}</dt>
              <dd className="mt-1"><a className="font-semibold text-cream" href={`mailto:${site.email}`}>{site.email}</a></dd>
            </div>
          )}
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.14em] text-leaf">{t("Hours", "समय")}</dt>
            <dd className="mt-1 text-ink">{t("Monday to Saturday, 10 am to 6 pm", "सोमवार से शनिवार, सुबह 10 बजे से शाम 6 बजे तक")}</dd>
          </div>
        </dl>
        <Mural kind="peacock" className="mt-10 w-full max-w-[230px] sm:max-w-[280px]" />
      </div>
      <EnquiryForm type="contact" />
    </div>
  );
}
