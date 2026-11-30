import type { Locale } from "@/i18n/config";

// Datos de contacto. Se muestran tal cual en /contact y en el pie.
export const profile = {
  name: "José Carlos Tenreiro Arias",
  shortName: "José Carlos Tenreiro",
  handle: "jose.tenreiro",
  email: "josectenreiro@gmail.com",
  phone: "+34 619 237 939",
  linkedin: "https://www.linkedin.com/in/jose-carlos-tenreiro",
  github: "https://github.com/joseetenreiro",
  // Ruta del CV en public/ por idioma. Mientras sea null no sale el botón.
  cv: { en: null, es: null } as Record<Locale, string | null>,
};

export function phoneHref(phone: string) {
  return `tel:${phone.replace(/\s+/g, "")}`;
}
