"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { locales, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";

const links = ["", "about", "solutions", "how-it-works", "impact", "contact"] as const;

export function Header({ locale, t }: { locale: Locale; t: Dict["nav"] }) {
  const path = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);
  const rest = path.replace(new RegExp(`^/${locale}`), "");
  const other = locales.find((l) => l !== locale) ?? locale; // with Swahili added, replace by a menu
  const label = (k: string) => (k === "" ? t.home : t[k as keyof typeof t]);
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/95 backdrop-blur">
      <div className="wrap flex items-center gap-3 py-2">
        <Logo locale={locale} />
        <nav aria-label="Main" className="ml-auto hidden items-center gap-1 lg:flex">
          {links.map((k) => {
            const href = `/${locale}${k ? `/${k}` : ""}`;
            const on = path === href;
            return <Link key={k} href={href} aria-current={on ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-medium ${on ? "bg-brand/10 text-brand" : "text-fg hover:text-brand"}`}>{label(k)}</Link>;
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <Link href={`/${other}${rest}`} hrefLang={other} lang={other} className="rounded-full border border-line px-3 py-2 text-sm font-semibold">{t.lang}</Link>
          <ThemeToggle label={t.theme} />
          <Link href={`/${locale}/join`} className="btn btn-gold hidden !py-2 text-sm sm:inline-flex">{t.join}</Link>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden" aria-expanded={open} aria-label={t.menu} onClick={() => setOpen(!open)}>☰</button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="wrap grid gap-1 pb-4 lg:hidden">
          {links.map((k) => <Link key={k} href={`/${locale}${k ? `/${k}` : ""}`} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-medium hover:bg-surface">{label(k)}</Link>)}
          <Link href={`/${locale}/join`} onClick={() => setOpen(false)} className="btn btn-gold mt-2">{t.join}</Link>
        </nav>
      )}
    </header>
  );
}
