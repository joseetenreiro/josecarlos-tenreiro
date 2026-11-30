import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

// URL pública del sitio: la configurada a mano, la de producción que define
// Vercel o, si no hay ninguna, la prevista. Nunca se lee de la petición.
export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "https://josecarlos-tenreiro.vercel.app";
}

// Canónica de la página en este idioma y enlaces a su versión en el otro
// (hreflang), con el inglés como versión por defecto.
export function pageAlternates(locale: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `/${l}${path}`;
  languages["x-default"] = `/${defaultLocale}${path}`;
  return { canonical: `/${locale}${path}`, languages };
}

// Rutas públicas fijas (sin idioma) para el sitemap.
export const staticPaths = ["", "/work", "/about", "/contact"];
