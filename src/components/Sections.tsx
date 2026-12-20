import Link from "next/link";
import type { ReactNode } from "react";
import type { Dict } from "@/i18n/en";
import { HowDiagram, RegionNetwork } from "./Diagrams";

export const Section = ({ children, tone = "plain", className = "" }: { children: ReactNode; tone?: "plain" | "soft"; className?: string }) => (
  <section className={`py-20 md:py-24 ${tone === "soft" ? "bg-surface" : ""} ${className}`}><div className="wrap">{children}</div></section>
);
export const Heading = ({ title, intro, as: H = "h2", eyebrow }: { title: string; intro?: string; as?: "h1" | "h2"; eyebrow?: string }) => (
  <div className="mb-10 max-w-3xl">
    {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
    <H className={H === "h1" ? "text-4xl md:text-6xl" : "text-3xl md:text-5xl"}>{title}</H>
    {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
  </div>
);
export const PageHead = ({ title, intro }: { title: string; intro: string }) => (
  <div className="bg-forest py-14 text-white"><div className="wrap"><h1 className="!text-white text-4xl md:text-5xl">{title}</h1><p className="mt-3 max-w-2xl text-white/85">{intro}</p></div></div>
);

export function Hero({ t, locale }: { t: Dict; locale: string }) {
  return (
    <section className="hero-section relative overflow-hidden bg-forest text-white">
      <div className="hero-glow hero-glow-one" aria-hidden="true" />
      <div className="hero-glow hero-glow-two" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap relative grid items-center gap-14 py-20 md:py-28 lg:grid-cols-2">
        <div>
          <p className="hero-reveal hero-reveal-one mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium">
            <span className="h-2 w-2 rounded-full bg-gold" />{t.hero.tag}
          </p>
          <h1 className="hero-reveal hero-reveal-two max-w-4xl !text-white text-4xl md:text-6xl lg:text-7xl">{t.hero.title}</h1>
          <p className="hero-reveal hero-reveal-three mt-6 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">{t.hero.text}</p>
          <div className="hero-reveal hero-reveal-four mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/join`} className="btn btn-gold">{t.hero.cta1}<span aria-hidden="true" className="ml-2">→</span></Link>
            <Link href={`/${locale}/about`} className="btn btn-outline text-white">{t.hero.cta2}</Link>
          </div>
        </div>
        <div className="hero-reveal hero-reveal-three relative mx-auto w-full max-w-lg" aria-hidden="true">
          <div className="market-card">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div><p className="text-xs uppercase tracking-[.18em] text-white/55">AgriConnect</p><p className="mt-1 font-display font-semibold">{t.hero.dashboard.title}</p></div>
              <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-gold">{t.hero.dashboard.live}</span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/[.07] p-3"><p className="text-xl font-bold text-white">20K</p><p className="mt-1 text-[11px] text-white/55">{t.hero.dashboard.farmers}</p></div>
              <div className="rounded-2xl bg-white/[.07] p-3"><p className="text-xl font-bold text-white">05</p><p className="mt-1 text-[11px] text-white/55">{t.hero.dashboard.markets}</p></div>
              <div className="rounded-2xl bg-white/[.07] p-3"><p className="text-xl font-bold text-white">05</p><p className="mt-1 text-[11px] text-white/55">{t.hero.dashboard.countries}</p></div>
            </div>
            <div className="market-map mt-5">
              <span className="market-node market-node-one" /><span className="market-node market-node-two" /><span className="market-node market-node-three" />
              <span className="market-node market-node-four" /><span className="market-node market-node-five" />
              <span className="market-line market-line-one" /><span className="market-line market-line-two" /><span className="market-line market-line-three" />
            </div>
          </div>
          <div className="market-float market-float-top"><span className="text-gold">●</span><span><b>{t.hero.dashboard.verified}</b><small>{t.hero.dashboard.verifiedText}</small></span></div>
          <div className="market-float market-float-bottom"><span className="grid h-9 w-9 place-items-center rounded-full bg-gold text-forest">↗</span><span><b>{t.hero.dashboard.regional}</b><small>{t.hero.dashboard.regionalText}</small></span></div>
        </div>
        <div className="hero-ticker col-span-full mt-2 max-w-4xl overflow-hidden rounded-full border border-white/15 bg-white/5 py-2" aria-label={t.who.title}>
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
  <Section><Heading title={t.challenge.title} intro={t.challenge.intro} eyebrow={t.challenge.eyebrow} />
    <div className="challenge-grid">{t.challenge.items.map(([h, p], index) => (
      <div key={h} className="challenge-card">
        <span className="challenge-number">0{index + 1}</span>
        <div><h3 className="text-xl">{h}</h3><p className="mt-2 leading-relaxed text-muted">{p}</p></div>
      </div>))}</div></Section>
);

export const SolutionCards = ({ t }: { t: Dict["solutions"] }) => (
  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{t.items.map((s, index) => (
    <article key={s.title} className="solution-card">
      <div className="solution-card-top"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand/10 text-2xl" aria-hidden>{s.icon}</div><span>0{index + 1}</span></div>
      <h3 className="mt-7 text-xl">{s.title}</h3><p className="mt-3 leading-relaxed text-muted">{s.text}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">{t.learn} <span aria-hidden="true">→</span></span>
    </article>))}</div>
);

export const Solutions = ({ t, locale }: { t: Dict; locale: string }) => (
  <Section tone="soft"><Heading title={t.solutions.title} intro={t.solutions.intro} eyebrow={t.solutions.eyebrow} /><SolutionCards t={t.solutions} />
    <p className="status-note mt-8"><span>{t.solutions.statusLabel}</span>{t.solutions.status}</p>
    <Link href={`/${locale}/solutions`} className="btn btn-primary mt-6">{t.solutions.learn}</Link></Section>
);

export const Steps = ({ t }: { t: Dict["how"] }) => (
  <ol className="grid gap-4">{t.steps.map(([h, p], i) => (
    <li key={h} className="step-card">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold font-display font-bold text-forest">{i + 1}</span>
      <div><h3 className="text-lg">{h}</h3><p className="mt-1 text-sm leading-relaxed text-muted">{p}</p></div></li>))}</ol>
);
export const HowSection = ({ t }: { t: Dict }) => (
  <Section><Heading title={t.how.title} eyebrow={t.how.eyebrow} />
    <div className="grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr]"><Steps t={t.how} /><div className="diagram-shell"><HowDiagram t={t.how} /></div></div>
  </Section>
);

export const Who = ({ t }: { t: Dict }) => (
  <Section tone="soft"><Heading title={t.who.title} />
    <ul className="flex flex-wrap gap-3">{t.who.items.map((w) => <li key={w} className="rounded-full border border-brand/40 bg-bg px-5 py-2 font-display font-medium">{w}</li>)}</ul></Section>
);

export const Region = ({ t }: { t: Dict }) => (
  <Section><div className="grid items-center gap-8 md:grid-cols-2"><div><Heading title={t.region.title} intro={t.region.text} /></div><RegionNetwork t={t.region} /></div></Section>
);

export const Ambition = ({ t }: { t: Dict }) => (
  <Section tone="soft"><div className="ambition-panel">
    <div><span className="rounded-full bg-gold px-3 py-1 text-sm font-semibold text-forest">{t.ambition.badge}</span>
      <p className="mt-4 font-display text-6xl font-bold text-brand md:text-8xl">{t.ambition.number}</p></div>
    <div><p className="section-eyebrow">{t.ambition.eyebrow}</p><h2 className="text-3xl md:text-4xl">{t.ambition.title}</h2><p className="mt-3 text-xl">{t.ambition.label}</p><p className="mt-3 max-w-xl text-muted">{t.ambition.note}</p></div></div></Section>
);

export const Cta = ({ t, locale }: { t: Dict; locale: string }) => (
  <Section><div className="cta-panel">
    <div className="cta-orb" aria-hidden="true" />
    <div className="relative"><p className="section-eyebrow !text-gold">{t.cta.eyebrow}</p>
      <h2 className="mx-auto max-w-3xl !text-white text-3xl md:text-5xl">{t.cta.title}</h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-white/75">{t.cta.text}</p>
      <Link href={`/${locale}/join`} className="btn btn-gold mt-8">{t.nav.join}<span aria-hidden="true" className="ml-2">→</span></Link>
    </div></div></Section>
);
