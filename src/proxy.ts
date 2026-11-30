import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, localeCookie } from "@/i18n/config";

// Toda ruta pública vive bajo /en o /es. Si la URL no trae idioma, se
// redirige al que eligió el visitante (cookie) o, si no eligió, al inglés.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (hasLocale(first)) return;

  const saved = request.cookies.get(localeCookie)?.value;
  const locale = hasLocale(saved) ? saved : defaultLocale;

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Fuera: recursos internos de Next, la API y cualquier archivo con extensión
  // (imágenes, vídeos, el CV en PDF, favicon, robots.txt...).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
