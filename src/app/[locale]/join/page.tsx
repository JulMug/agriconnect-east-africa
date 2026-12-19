import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { pageMeta } from "@/lib/page-meta";
import { PageHead, Section } from "@/components/Sections";
import { LeadForm } from "@/components/LeadForm";

export const generateMetadata = ({ params }: { params: { locale: string } }) => pageMeta(params.locale, "join");

export default function Join({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale);
  return (<><PageHead title={t.join.title} intro={t.join.intro} /><Section><LeadForm mode="join" t={t} locale={params.locale} /></Section></>);
}
