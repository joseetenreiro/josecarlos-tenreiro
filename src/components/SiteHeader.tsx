import Link from "next/link";
import { profile } from "@/content/profile";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { LangSwitch } from "./LangSwitch";
import { SiteNav } from "./SiteNav";

export async function SiteHeader() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link className="brand" href={`/${locale}`}>
          <i aria-hidden="true" />
          {profile.handle}
        </Link>
        <div className="site-header__right">
          <SiteNav
            locale={locale}
            label={t.nav.label}
            items={[
              { href: "/work", label: t.nav.work },
              { href: "/about", label: t.nav.about },
              { href: "/contact", label: t.nav.contact },
            ]}
          />
          <LangSwitch current={locale} label={t.nav.language} />
        </div>
      </div>
    </header>
  );
}
