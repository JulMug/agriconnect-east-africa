import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { pageMeta } from "@/lib/page-meta";
import { PageHead, Section } from "@/components/Sections";
import { LeadForm } from "@/components/LeadForm";

export const generateMetadata = ({ params }: { params: { locale: string } }) => pageMeta(params.locale, "contact");

export default function Contact({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale);
  return (<><PageHead title={t.contact.title} intro={t.contact.intro} />
    <Section><div className="grid gap-10 md:grid-cols-[1fr,1.2fr]">
      <div className="space-y-4">{t.contact.cards.map(([h, v]) => <div key={h} className="rounded-2xl border border-line bg-surface p-5"><h2 className="text-lg">{h}</h2><p className="text-muted">{v}</p></div>)}
        <p className="text-sm text-muted">{t.contact.placeholder}</p><p>{t.contact.social}: LinkedIn, Facebook, X <span className="text-muted">(placeholders)</span></p></div>
      <LeadForm mode="contact" t={t} locale={params.locale} /></div></Section></>);
}
