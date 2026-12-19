import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Ambition, Challenge, Cta, Hero, HowSection, Region, Solutions, Who } from "@/components/Sections";

export default function Home({ params }: { params: { locale: Locale } }) {
  const t = getDictionary(params.locale), locale = params.locale;
  return (<><Hero t={t} locale={locale} /><Challenge t={t} /><Solutions t={t} locale={locale} /><HowSection t={t} /><Who t={t} /><Region t={t} /><Ambition t={t} /><Cta t={t} locale={locale} /></>);
}
