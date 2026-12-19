import Link from "next/link";
import { Logo } from "./Logo";
import type { Dict } from "@/i18n/en";

export function Footer({ locale, t }: { locale: string; t: Dict }) {
  const nav = [["", t.nav.home], ["about", t.nav.about], ["solutions", t.nav.solutions], ["how-it-works", t.nav["how-it-works"]], ["impact", t.nav.impact], ["contact", t.nav.contact], ["join", t.nav.join]];
  return (
    <footer className="mt-20 bg-forest text-white">
      <div className="wrap grid gap-8 py-12 md:grid-cols-3">
        <div className="space-y-3"><Logo locale={locale} /><p className="max-w-xs text-sm text-white/80">{t.footer.tagline}</p></div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-1 text-sm">{nav.map(([k, l]) => <Link key={k} href={`/${locale}${k ? `/${k}` : ""}`} className="py-1 text-white/90 hover:text-white">{l}</Link>)}</nav>
        <div className="space-y-1 text-sm text-white/90">
          {t.contact.cards.map(([l, v]) => <p key={l}>{l}: <span className="text-white">{v}</span></p>)}
          <p className="pt-2">{t.contact.social}: LinkedIn, Facebook, X <span className="text-white/60">(placeholders)</span></p>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 text-center text-xs text-white/70">© {new Date().getFullYear()} AgriConnect East Africa. {t.footer.rights} {t.footer.placeholder}</div>
    </footer>
  );
}
