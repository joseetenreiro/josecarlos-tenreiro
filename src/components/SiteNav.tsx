"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

type Item = { href: string; label: string };

// Enlaces de la cabecera con la página activa marcada.
export function SiteNav({ locale, items, label }: { locale: Locale; items: Item[]; label: string }) {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label={label}>
      {items.map((item) => {
        const href = `/${locale}${item.href}`;
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link key={item.href} href={href} aria-current={active ? "page" : undefined}>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
