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

  return (
    <article className="case">
      <header className="wrap case-hero">
        <Link className="case-hero__back" href={`/${locale}/work`}>{p.back}</Link>
        <div className="label">{project.kind[locale]}</div>
        <h1>{project.title[locale]}</h1>
        <p className="case-hero__lede">{project.summary[locale]}</p>
        <dl className="case-meta">
          <div><dt>{p.year}</dt><dd>{project.year}</dd></div>
          <div><dt>{p.role}</dt><dd>{project.role[locale]}</dd></div>
          <div>
            <dt>{p.status}</dt>
            <dd className={project.status === "in-progress" ? "is-wip" : "is-done"}>
              {project.status === "in-progress" ? p.statusWip : p.statusDone}
            </dd>
          </div>
          {project.credits && (
            <div>
              <dt>{project.creditsLabel === "team" ? p.team : p.supervisors}</dt>
              <dd className="case-meta__people">
                {project.credits.map((c) => (
                  <span key={c.name}>{c.name} <small>· {c.role[locale]}</small></span>
                ))}
              </dd>
            </div>
          )}
        </dl>
        <div className="text-links">
          {project.links.repo && <a href={project.links.repo} {...external}>{p.github} ↗</a>}
          {project.links.demo && <a href={project.links.demo} {...external}>{p.demo} ↗</a>}
        </div>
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

      {project.highlights.length > 0 && (
        <div className="wrap">
          <dl className="readouts case-readouts" aria-label={p.highlights}>
            {project.highlights.map((h) => (
              <div key={h.label.en}>
                <dt className="label">{h.label[locale]}</dt>
                <dd><em>{h.value[locale]}</em></dd>
              </div>
            ))}
          </dl>
        </div>
      )}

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
