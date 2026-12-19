import { en, type Dict } from "./en";
import { fr } from "./fr";
import type { Locale } from "./config";
const dicts: Record<Locale, Dict> = { en, fr };
export const getDictionary = (l: Locale): Dict => dicts[l];
