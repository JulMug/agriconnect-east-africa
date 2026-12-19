import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { pageMeta } from "@/lib/page-meta";
import { Cta, Heading, PageHead, Section } from "@/components/Sections";

export const generateMetadata = ({ params }: { params: { locale: string } }) => pageMeta(params.locale, "about");

export default function About({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale);
  return (<>
    <PageHead title={t.about.title} intro={t.about.intro} />
    <Section><div className="grid max-w-3xl gap-8">{t.about.blocks.map(([h, p]) => <div key={h}><h2 className="text-2xl">{h}</h2><p className="mt-2 text-muted">{p}</p></div>)}</div></Section>
    <Section tone="soft"><Heading title={t.about.valuesTitle} />
      <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{t.about.values.map(([h, p]) => <div key={h} className="rounded-2xl border border-line bg-bg p-5"><dt className="font-display text-xl font-semibold text-brand">{h}</dt><dd className="mt-1 text-muted">{p}</dd></div>)}</dl></Section>
    <Cta t={t} locale={params.locale} />
  </>);
}
