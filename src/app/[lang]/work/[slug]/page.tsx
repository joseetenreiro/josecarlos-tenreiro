import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ZoomImage } from "@/components/ZoomImage";
import { getProject, projects, type Figure } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageAlternates } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const [{ slug }, locale] = await Promise.all([params, getLocale()]);
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title[locale],
    description: project.summary[locale],
    alternates: pageAlternates(locale, `/work/${slug}`),
    // La portada del vídeo es la imagen al compartir el enlace del proyecto.
    openGraph: {
      type: "article",
      title: project.title[locale],
      description: project.summary[locale],
      ...(project.cover && { images: [{ url: project.cover.src, width: 1280, height: 720, alt: project.cover.alt[locale] }] }),
    },
  };
}

type Labels = { enlarge: string; close: string };

function ProjectFigure({ figure, locale, labels, sizes }: { figure: Figure; locale: Locale; labels: Labels; sizes: string }) {
  return (
    <figure className="fig">
      <ZoomImage
        src={figure.src}
        width={figure.width}
        height={figure.height}
        alt={figure.alt[locale]}
        caption={figure.caption[locale]}
        sizes={sizes}
        enlargeLabel={labels.enlarge}
        closeLabel={labels.close}
      />
      <figcaption>{figure.caption[locale]}</figcaption>
    </figure>
  );
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const [{ slug }, locale, t] = await Promise.all([params, getLocale(), getDictionary()]);
  const project = getProject(slug);
  if (!project) notFound();

  const p = t.project;
  const labels = { enlarge: p.enlarge, close: p.close };
  const external = { target: "_blank", rel: "noopener noreferrer" };
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  // Ficha con año, estado, contexto y equipo o tutores. En escritorio va a la
  // derecha del título; en móvil, debajo del vídeo para que este aparezca antes.
  const side = (
    <>
      <dl className="case-facts">
        <div><dt>{p.year}</dt><dd>{project.year}</dd></div>
        <div>
          <dt>{p.status}</dt>
          <dd className={project.status === "in-progress" ? "is-wip" : "is-done"}>
            {project.status === "in-progress" ? p.statusWip : p.statusDone}
          </dd>
        </div>
        <div className="case-facts__wide"><dt>{p.role}</dt><dd>{project.role[locale]}</dd></div>
      </dl>
      {project.credits && (
        <div className="case-people">
          <h2 className="label">{project.creditsLabel === "team" ? p.team : p.supervisors}</h2>
          <ul>
            {project.credits.map((c) => (
              <li key={c.name}>
                <strong>{c.name}</strong>
                <span>{c.role[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );

  return (
    <article className="case">
      <header className="wrap case-hero">
        <div className="case-hero__main">
          <Link className="case-hero__back" href={`/${locale}/work`}>{p.back}</Link>
          <div className="label">{project.kind[locale]}</div>
          <h1>{project.title[locale]}</h1>
          <p className="case-hero__lede">{project.summary[locale]}</p>
          {project.highlights.length > 0 && (
            <dl className="case-stats" aria-label={p.highlights}>
              {project.highlights.map((h) => (
                <div key={h.label.en} title={h.label[locale]}>
                  <dt>{h.label[locale]}</dt>
                  <dd>{h.value[locale]}</dd>
                </div>
              ))}
            </dl>
          )}
          {(project.links.repo || project.links.demo) && (
            <div className="case-actions">
              {project.links.repo && (
                <a className="link-btn" href={project.links.repo} {...external}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>
                  {p.github} <span aria-hidden="true">↗</span>
                </a>
              )}
              {project.links.demo && (
                <a className="link-btn" href={project.links.demo} {...external}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2.5v11l9-5.5-9-5.5Z" /></svg>
                  {p.demo} <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          )}
        </div>

        <aside className="panel case-hero__side case-side--desktop">{side}</aside>
      </header>

      <section className="wrap case-video" aria-label={p.intro}>
        {project.video ? (
          <>
            <div className="player">
              <video controls playsInline preload="none" poster={project.video.poster} src={project.video.src} />
            </div>
            <p className="note">{p.intro} · {project.video.duration} · {project.video.subtitles[locale]}</p>
          </>
        ) : (
          <div className="player player--soon">
            <div>
              <span className="label">{p.intro}</span>
              <strong>{p.videoSoon}</strong>
              <p>{p.videoSoonText}</p>
            </div>
          </div>
        )}
      </section>

      <div className="wrap case-side--mobile">
        <aside className="panel case-hero__side">{side}</aside>
      </div>

      <div className="wrap chapters">
        {project.sections.map((s, i) => (
          <section key={s.title.en} className={`chapter${s.figure ? "" : " chapter--text"}`}>
            <div className="chapter__text">
              <span className="chapter__num">{String(i + 1).padStart(2, "0")}</span>
              <h2>{s.title[locale]}</h2>
              <p>{s.body[locale]}</p>
            </div>
            {s.figure && (
              <ProjectFigure figure={s.figure} locale={locale} labels={labels} sizes="(max-width: 960px) 100vw, 60vw" />
            )}
          </section>
        ))}
      </div>

      {project.gallery.length > 0 && (
        <section className="wrap gallery">
          <div className="gallery__head">
            <h2 className="section-title">{p.gallery}</h2>
            <p className="note">{p.galleryHint}</p>
          </div>
          <div className="gallery__grid">
            {project.gallery.map((figure) => (
              <ProjectFigure key={figure.src} figure={figure} locale={locale} labels={labels} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw" />
            ))}
          </div>
        </section>
      )}

      <footer className="wrap case-foot">
        <div className="tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        {next.slug !== project.slug && (
          <Link className="next-project" href={`/${locale}/work/${next.slug}`}>
            <span className="label">{p.next} →</span>
            <strong>{next.title[locale]}</strong>
          </Link>
        )}
      </footer>
    </article>
  );
}
