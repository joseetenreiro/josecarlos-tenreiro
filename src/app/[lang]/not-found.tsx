import Link from "next/link";
import { getDictionary, getLocale } from "@/i18n/dictionaries";

export default async function NotFound() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <div className="wrap page not-found">
      <div className="label">404</div>
      <h1>{t.notFound.title}</h1>
      <p>{t.notFound.text}</p>
      <Link className="btn btn--primary" href={`/${locale}`}>{t.notFound.back}</Link>
    </div>
  );
}
