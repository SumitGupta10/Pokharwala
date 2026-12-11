import Link from "next/link";
import { notFound } from "next/navigation";
import { hindiNotice, policies } from "@/lib/policies";
import { getT } from "@/lib/lang";

// Rendered per request: the language comes from a cookie.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { t } = await getT();
  const policy = policies[slug];
  return { title: policy ? t(policy.title, policy.titleHi) : t("Policy", "नीति") };
}

export default async function PolicyPage({ params }) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) notFound();
  const { lang, t } = await getT();
  const hi = lang === "hi" && policy.sectionsHi;
  const sections = hi ? policy.sectionsHi : policy.sections;

  return (
    <div className="shell max-w-3xl pb-10 pt-12">
      <p className="eyebrow">{t("Policies", "नीतियाँ")}</p>
      <h1 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">{t(policy.title, policy.titleHi)}</h1>
      {hi && <p className="mt-4 rounded-xl border border-line bg-paper px-4 py-3 text-sm text-muted">{hindiNotice}</p>}

      <div className="mt-8 space-y-8">
        {sections.map(([heading, body]) => (
          <section key={heading}>
            <h2 className="text-2xl font-semibold text-cream">{heading}</h2>
            <p className="mt-2 leading-relaxed text-ink/85">{body}</p>
          </section>
        ))}
      </div>

      <nav className="mt-12 flex flex-wrap gap-2 border-t border-line pt-6" aria-label={t("Other policies", "अन्य नीतियाँ")}>
        {Object.entries(policies)
          .filter(([key]) => key !== slug)
          .map(([key, p]) => (
            <Link key={key} href={`/policies/${key}`} className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-cream hover:border-gold">
              {t(p.title, p.titleHi)}
            </Link>
          ))}
        <Link href="/contact" className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-cream hover:border-gold">
          {t("Contact us", "हमसे संपर्क करें")}
        </Link>
      </nav>
    </div>
  );
}
