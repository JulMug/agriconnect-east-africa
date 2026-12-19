import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { pageMeta } from "@/lib/page-meta";
import { Ambition, Cta, Heading, PageHead, Section } from "@/components/Sections";

export const generateMetadata = ({ params }: { params: { locale: string } }) => pageMeta(params.locale, "impact");

export default function Impact({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale), tags = t.impact.tags as Record<string, string>;
  return (<>
    <PageHead title={t.impact.title} intro={t.impact.intro} />
    <Section><ul className="grid gap-4 md:grid-cols-2">{t.impact.items.map((i) => (
      <li key={i} className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5"><span className="font-medium">{i}</span>
        <span className="shrink-0 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-forest">{t.ambition.badge}</span></li>))}</ul></Section>
    <Section tone="soft"><Heading title={t.impact.statusTitle} />
      <div className="grid gap-5 md:grid-cols-3">{t.impact.status.map(([h, p, k]) => (
        <div key={h} className="rounded-2xl border border-line bg-bg p-5"><span className="text-sm font-semibold text-brand">{tags[k]}</span><h3 className="mt-1 text-xl">{h}</h3><p className="mt-1 text-muted">{p}</p></div>))}</div></Section>
    <Ambition t={t} />
    <Cta t={t} locale={params.locale} />
  </>);
}
