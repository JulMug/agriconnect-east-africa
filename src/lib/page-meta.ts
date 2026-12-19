import type { Metadata } from "next";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, locales } from "@/i18n/config";
import type { PageKey } from "./site";

export function pageMeta(locale: string, key: PageKey): Metadata {
  if (!isLocale(locale)) return {};
  const [title, description] = getDictionary(locale).meta.pages[key];
  return { title, description, alternates: { canonical: `/${locale}/${key}`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}/${key}`])) } };
}
