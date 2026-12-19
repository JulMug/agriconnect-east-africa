import Link from "next/link";
import type { ReactNode } from "react";
import type { Dict } from "@/i18n/en";
import { HowDiagram, RegionNetwork } from "./Diagrams";

export const Section = ({ children, tone = "plain", className = "" }: { children: ReactNode; tone?: "plain" | "soft"; className?: string }) => (
  <section className={`py-16 ${tone === "soft" ? "bg-surface" : ""} ${className}`}><div className="wrap">{children}</div></section>
);
export const Heading = ({ title, intro, as: H = "h2" }: { title: string; intro?: string; as?: "h1" | "h2" }) => (
  <div className="mb-8 max-w-2xl"><H className={H === "h1" ? "text-4xl md:text-5xl" : "text-3xl md:text-4xl"}>{title}</H>{intro && <p className="mt-3 text-muted">{intro}</p>}</div>
);
export const PageHead = ({ title, intro }: { title: string; intro: string }) => (
  <div className="bg-forest py-14 text-white"><div className="wrap"><h1 className="!text-white text-4xl md:text-5xl">{title}</h1><p className="mt-3 max-w-2xl text-white/85">{intro}</p></div></div>
);

export function Hero({ t, locale }: { t: Dict; locale: string }) {
  return (
    <section className="relative overflow-hidden bg-forest text-white">
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <svg aria-hidden className="absolute inset-x-0 bottom-0 h-40 w-full md:h-56" viewBox="0 0 1200 240" preserveAspectRatio="none">
        <path className="hero-land hero-land-one" d="M0 150 C 250 60 500 200 800 110 S 1100 90 1200 120 V240 H0Z" fill="#2f6b1c" opacity=".55" />
        <path className="hero-land hero-land-two" d="M0 190 C 300 120 600 240 900 160 S 1150 150 1200 170 V240 H0Z" fill="#7aa81a" opacity=".55" />
        <path className="hero-land hero-land-three" d="M0 225 C 400 190 800 250 1200 205 V240 H0Z" fill="#c99a2b" opacity=".75" />
      </svg>
      <div className="wrap relative py-20 md:py-28">
        <p className="hero-reveal hero-reveal-one mb-5 inline-block rounded-full bg-white/10 px-4 py-1 text-sm">{t.hero.tag}</p>
        <h1 className="hero-reveal hero-reveal-two max-w-3xl !text-white text-4xl md:text-6xl">{t.hero.title}</h1>
        <p className="hero-reveal hero-reveal-three mt-6 max-w-2xl text-lg text-white/90">{t.hero.text}</p>
        <div className="hero-reveal hero-reveal-four mt-8 flex flex-wrap gap-3">
          <Link href={`/${locale}/join`} className="btn btn-gold">{t.hero.cta1}</Link>
          <Link href={`/${locale}/about`} className="btn btn-outline text-white">{t.hero.cta2}</Link>
        </div>
        <div className="hero-ticker mt-12 max-w-3xl overflow-hidden rounded-full border border-white/15 bg-white/5 py-2 md:mt-14" aria-label={t.who.title}>
          <div className="hero-ticker-track">
            {[...t.who.items, ...t.who.items].map((item, index) => (
              <span key={`${item}-${index}`} className="inline-flex items-center whitespace-nowrap px-5 text-sm font-medium text-white/90">
                <span className="mr-5 h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />{item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export const Challenge = ({ t }: { t: Dict }) => (
  <Section><Heading title={t.challenge.title} intro={t.challenge.intro} />
    <div className="grid gap-5 md:grid-cols-2">{t.challenge.items.map(([h, p]) => (
      <div key={h} className="border-l-4 border-gold pl-5"><h3 className="text-xl">{h}</h3><p className="mt-1 text-muted">{p}</p></div>))}</div></Section>
);

export const SolutionCards = ({ t }: { t: Dict["solutions"] }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{t.items.map((s) => (
    <article key={s.title} className="rounded-2xl border border-line bg-surface p-6">
      <div className="mb-3 grid h-12 w-12 place-items-center rounded-full bg-brand/10 text-2xl" aria-hidden>{s.icon}</div>
      <h3 className="text-xl">{s.title}</h3><p className="mt-2 text-muted">{s.text}</p></article>))}</div>
);

export const Solutions = ({ t, locale }: { t: Dict; locale: string }) => (
  <Section tone="soft"><Heading title={t.solutions.title} intro={t.solutions.intro} /><SolutionCards t={t.solutions} />
    <p className="mt-6 rounded-xl border border-gold/60 bg-gold/10 p-4 text-sm">{t.solutions.status}</p>
    <Link href={`/${locale}/solutions`} className="btn btn-primary mt-6">{t.solutions.learn}</Link></Section>
);

export const Steps = ({ t }: { t: Dict["how"] }) => (
  <ol className="grid gap-5 md:grid-cols-4">{t.steps.map(([h, p], i) => (
    <li key={h} className="relative rounded-2xl border border-line bg-surface p-6">
      <span className="mb-3 grid h-9 w-9 place-items-center rounded-full bg-gold font-display font-bold text-forest">{i + 1}</span>
      <h3 className="text-lg">{h}</h3><p className="mt-1 text-muted">{p}</p></li>))}</ol>
);
export const HowSection = ({ t }: { t: Dict }) => (<Section><Heading title={t.how.title} /><Steps t={t.how} /></Section>);

export const Who = ({ t }: { t: Dict }) => (
  <Section tone="soft"><Heading title={t.who.title} />
    <ul className="flex flex-wrap gap-3">{t.who.items.map((w) => <li key={w} className="rounded-full border border-brand/40 bg-bg px-5 py-2 font-display font-medium">{w}</li>)}</ul></Section>
);

export const Region = ({ t }: { t: Dict }) => (
  <Section><div className="grid items-center gap-8 md:grid-cols-2"><div><Heading title={t.region.title} intro={t.region.text} /></div><RegionNetwork t={t.region} /></div></Section>
);

export const Ambition = ({ t }: { t: Dict }) => (
  <Section tone="soft"><div className="grid items-center gap-6 md:grid-cols-[auto,1fr]">
    <div><span className="rounded-full bg-gold px-3 py-1 text-sm font-semibold text-forest">{t.ambition.badge}</span>
      <p className="mt-3 font-display text-7xl font-bold text-brand">{t.ambition.number}</p></div>
    <div><h2 className="text-3xl">{t.ambition.title}</h2><p className="mt-2 text-xl">{t.ambition.label}</p><p className="mt-2 text-muted">{t.ambition.note}</p></div></div></Section>
);

export const Cta = ({ t, locale }: { t: Dict; locale: string }) => (
  <Section><div className="rounded-3xl bg-brand px-6 py-14 text-center text-onbrand md:px-12">
    <h2 className="mx-auto max-w-2xl !text-onbrand text-3xl md:text-4xl">{t.cta.title}</h2>
    <p className="mx-auto mt-3 max-w-xl opacity-90">{t.cta.text}</p>
    <Link href={`/${locale}/join`} className="btn btn-gold mt-6">{t.nav.join}</Link></div></Section>
);
