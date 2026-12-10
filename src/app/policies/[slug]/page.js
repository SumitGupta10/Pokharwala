import Link from "next/link";
import { notFound } from "next/navigation";
import { policies } from "@/lib/policies";

export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: policies[slug]?.title || "Policy" };
}

export default async function PolicyPage({ params }) {
  const { slug } = await params;
  const policy = policies[slug];
  if (!policy) notFound();

  return (
    <div className="shell max-w-3xl pb-10 pt-12">
      <p className="eyebrow">Policies</p>
      <h1 className="mt-2 text-4xl font-semibold text-cream sm:text-5xl">{policy.title}</h1>

      <div className="mt-8 space-y-8">
        {policy.sections.map(([heading, body]) => (
          <section key={heading}>
            <h2 className="text-2xl font-semibold text-cream">{heading}</h2>
            <p className="mt-2 leading-relaxed text-ink/85">{body}</p>
          </section>
        ))}
      </div>

      <nav className="mt-12 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Other policies">
        {Object.entries(policies)
          .filter(([key]) => key !== slug)
          .map(([key, p]) => (
            <Link key={key} href={`/policies/${key}`} className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-cream hover:border-gold">
              {p.title}
            </Link>
          ))}
        <Link href="/contact" className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-cream hover:border-gold">
          Contact us
        </Link>
      </nav>
    </div>
  );
}
