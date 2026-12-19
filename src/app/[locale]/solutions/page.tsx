import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { pageMeta } from "@/lib/page-meta";
import { Cta, PageHead, Section } from "@/components/Sections";

export const generateMetadata = ({ params }: { params: { locale: string } }) => pageMeta(params.locale, "solutions");

export default function SolutionsPage({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale);
  return (<>
    <PageHead title={t.solutionsPage.title} intro={t.solutionsPage.intro} />
    <Section><div className="grid gap-6">{t.solutions.items.map((s) => (
      <article key={s.title} id={s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="grid gap-4 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[auto,1fr]">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-brand/10 text-3xl" aria-hidden>{s.icon}</div>
        <div><h2 className="text-2xl">{s.title}</h2><p className="mt-2 font-medium">{s.text}</p><p className="mt-2 text-muted">{s.more}</p></div></article>))}</div>
      <p className="mt-6 rounded-xl border border-gold/60 bg-gold/10 p-4 text-sm">{t.solutions.status}</p></Section>
    <Cta t={t} locale={params.locale} />
  </>);
}
