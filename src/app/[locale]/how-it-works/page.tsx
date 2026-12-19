import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { pageMeta } from "@/lib/page-meta";
import { Cta, Heading, PageHead, Section, Steps } from "@/components/Sections";
import { HowDiagram } from "@/components/Diagrams";

export const generateMetadata = ({ params }: { params: { locale: string } }) => pageMeta(params.locale, "how-it-works");

export default function How({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale);
  return (<>
    <PageHead title={t.how.title} intro={t.how.diagramText} />
    <Section><Heading title={t.how.diagramTitle} /><HowDiagram t={t.how} /></Section>
    <Section tone="soft"><Heading title={t.how.title} /><Steps t={t.how} /></Section>
    <Cta t={t} locale={params.locale} />
  </>);
}
