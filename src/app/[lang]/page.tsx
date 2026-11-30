import type { Metadata } from "next";
import Link from "next/link";
import { ProjectRow } from "@/components/ProjectRow";
import { Scope } from "@/components/Scope";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageAlternates } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: pageAlternates(await getLocale()) };
}

export default async function HomePage() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const cv = profile.cv[locale];

  return (
    <>
      <section className="hero">
        <Scope />
        <div className="wrap hero__inner">
          <div className="label"><b>●</b> {t.home.eyebrow}</div>
          <h1>
            {t.home.titleLine1}
            <br />
            <span>{t.home.titleLine2}</span>
          </h1>
          <p className="hero__lede">{t.home.lede}</p>
          <div className="cta">
            <Link className="btn btn--primary" href={`/${locale}/work`}>{t.home.ctaWork}</Link>
            {cv && <a className="btn" href={cv} download>{t.home.ctaCv}</a>}
          </div>
          <dl className="readouts">
            {t.home.readouts.map((r) => (
              <div key={r.label}>
                <dt className="label">{r.label}</dt>
                <dd>
                  {r.text ?? (
                    <span className="nowrap">
                      <em>{r.value}</em>{r.suffix}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap block">
        <div className="block__head">
          <div className="label">{t.home.workEyebrow} · {String(projects.length).padStart(2, "0")}</div>
          <h2>{t.home.workTitle}</h2>
        </div>
        <div className="index">
          {projects.map((project, i) => (
            <ProjectRow key={project.slug} project={project} index={i} locale={locale} labels={{ inProgress: t.work.inProgress }} />
          ))}
        </div>
      </section>

      <section className="wrap block">
        <div className="callout">
          <h2>{t.home.contactTitle}</h2>
          <p>{t.home.contactText}</p>
          <Link className="btn btn--primary" href={`/${locale}/contact`}>{t.home.contactCta}</Link>
        </div>
      </section>
    </>
  );
}
