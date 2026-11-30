import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { defaultLocale, locales } from "@/i18n/config";
import { getSiteUrl, staticPaths } from "@/lib/site";

// Cada página aparece en los dos idiomas, y cada versión enlaza a la otra.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const paths = [...staticPaths, ...projects.map((p) => `/work/${p.slug}`)];

  return paths.flatMap((path) => {
    const languages: Record<string, string> = {};
    for (const l of locales) languages[l] = `${base}/${l}${path}`;
    languages["x-default"] = `${base}/${defaultLocale}${path}`;

    return locales.map((locale) => ({
      url: `${base}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : path.startsWith("/work/") ? 0.8 : 0.6,
      alternates: { languages },
    }));
  });
}
