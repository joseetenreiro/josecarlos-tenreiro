import { lang } from "next/root-params";
import { defaultLocale, hasLocale, type Locale } from "./config";
import { en } from "./en";
import { es } from "./es";

const dictionaries = { en, es };

// Idioma de la petición actual, leído del segmento [lang] sin pasarlo por props.
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  return hasLocale(value) ? value : defaultLocale;
}

export async function getDictionary() {
  return dictionaries[await getLocale()];
}
