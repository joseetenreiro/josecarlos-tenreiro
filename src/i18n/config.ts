export const locales = ["en", "es"] as const;

export type Locale = (typeof locales)[number];

// El inglés es el idioma por defecto: la raíz y cualquier ruta sin prefijo
// redirigen a /en salvo que el visitante haya elegido otro con el botón.
export const defaultLocale: Locale = "en";

// Cookie que guarda la elección del botón EN/ES.
export const localeCookie = "lang";

export function hasLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}
