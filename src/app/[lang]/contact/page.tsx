import type { Metadata } from "next";
import { CopyButton } from "@/components/CopyButton";
import { phoneHref, profile } from "@/content/profile";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageAlternates } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  return { title: t.contact.title, description: t.contact.lede, alternates: pageAlternates(locale, "/contact") };
}

export default async function ContactPage() {
  const t = await getDictionary();
  const c = t.contact;
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <div className="wrap page">
      <header className="page__head">
        <h1>{c.title}</h1>
        <p>{c.lede}</p>
      </header>

      <div className="contact-email">
        <span className="label">{c.email}</span>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <CopyButton value={profile.email} label={c.copy} done={c.copied} />
      </div>

      <ul className="contact-list">
        <li className="panel">
          <span className="label">{c.phone}</span>
          <a href={phoneHref(profile.phone)}>{profile.phone}</a>
          <CopyButton value={profile.phone} label={c.copy} done={c.copied} />
        </li>
        <li className="panel">
          <span className="label">{c.linkedin}</span>
          <a href={profile.linkedin} {...external}>linkedin.com/in/jose-carlos-tenreiro ↗</a>
        </li>
        <li className="panel">
          <span className="label">{c.github}</span>
          <a href={profile.github} {...external}>github.com/joseetenreiro ↗</a>
        </li>
        <li className="panel">
          <span className="label">{c.location}</span>
          <span>{c.locationValue}</span>
        </li>
      </ul>
    </div>
  );
}
