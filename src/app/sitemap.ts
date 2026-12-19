import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { pages, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) => ["", ...pages].map((p) => ({
    url: `${siteUrl}/${l}${p ? `/${p}` : ""}`, lastModified: new Date(),
    alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${siteUrl}/${x}${p ? `/${p}` : ""}`])) },
  })));
}
