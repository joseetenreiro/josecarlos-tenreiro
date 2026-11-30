import type { Metadata } from "next";
import Image from "next/image";
import { InterestViz, SignalChain } from "@/components/AboutVisuals";
import { Scope } from "@/components/Scope";
import { profile } from "@/content/profile";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageAlternates } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  return { title: t.about.title, description: t.about.lede, alternates: pageAlternates(locale, "/about") };
}

export default async function AboutPage() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const a = t.about;
  const cv = profile.cv[locale];

  return (
    <>
      <section className="hero hero--about">
        <Scope />
        <header className="wrap hero__inner page__head about-head">
          <div>
            <h1>{a.title}</h1>
            <p>{a.lede}</p>
          </div>
          <figure className="portrait">
            <Image
              src="/images/jose-tenreiro.jpg"
              alt={a.photoAlt}
              width={1254}
              height={1254}
              sizes="(max-width: 640px) 160px, 280px"
              priority
            />
          </figure>
        </header>
      </section>

      <div className="wrap page page--after-hero">
        <div className="about">
          <div className="about__story">
            {a.body.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
            {cv && <a className="btn btn--primary" href={cv} download>{t.home.ctaCv}</a>}
          </div>

          <aside className="panel about__side">
            <h2 className="label">{a.languagesTitle}</h2>
            <dl className="kv">
              {a.languages.map((l) => (
                <div key={l.name}><dt>{l.name}</dt><dd>{l.level}</dd></div>
              ))}
            </dl>
            <h2 className="label">{a.skillsTitle}</h2>
            <div className="tags">
              {a.skills.map((s) => <span key={s}>{s}</span>)}
            </div>
          </aside>
        </div>

        <section className="block">
          <h2 className="section-title">{a.chainTitle}</h2>
          <SignalChain steps={a.chain} label={a.chainTitle} />
        </section>

        <section className="block">
          <h2 className="section-title">{a.interestsTitle}</h2>
          <div className="interests">
            {a.interests.map((item, i) => (
              <article key={item.title} className="panel interest">
                <InterestViz kind={item.icon} />
                <div className="interest__body">
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="block">
          <h2 className="section-title">{a.educationTitle}</h2>
          <ol className="timeline">
            {a.education.map((e) => (
              <li key={e.title}>
                <span className="timeline__period">{e.period}</span>
                <div>
                  <h3>{e.title}</h3>
                  <p className="timeline__place">{e.place}</p>
                  <p>{e.note}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="block">
          <h2 className="section-title">{a.certsTitle}</h2>
          <ul className="certs">
            {a.certs.map((c) => (
              <li key={c.title} className="panel">
                <h3>{c.title}</h3>
                <p>{c.place} · {c.year}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
