import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import "@fontsource-variable/outfit";
import "@fontsource-variable/inter";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { siteUrl } from "@/lib/site";

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  if (!isLocale(params.locale)) return {};
  const t = getDictionary(params.locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: "%s | AgriConnect East Africa" },
    description: t.meta.description,
    keywords: ["agritech East Africa", "agricultural market access", "connecting farmers to buyers", "farmer marketplace", "cross-border agricultural trade", "agricultural supply chains"],
    openGraph: { title: t.meta.title, description: t.meta.description, siteName: "AgriConnect East Africa", type: "website", locale: params.locale === "fr" ? "fr_FR" : "en_US", images: ["/logo-square.jpeg"] },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: ["/logo-square.jpeg"] },
  };
}

export default function RootLayout({ children, params }: { children: React.ReactNode; params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale, t = getDictionary(locale);
  const ld = { "@context": "https://schema.org", "@type": "Organization", name: "AgriConnect East Africa", url: siteUrl, logo: `${siteUrl}/logo.png`, slogan: t.footer.tagline };
  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-gold focus:p-3">{t.skip}</a>
          <Header locale={locale} t={t.nav} />
          <main id="main">{children}</main>
          <Footer locale={locale} t={t} />
        </ThemeProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </body>
    </html>
  );
}
