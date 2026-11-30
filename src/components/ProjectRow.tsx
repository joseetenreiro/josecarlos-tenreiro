import Link from "next/link";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import { RowPreview } from "./RowPreview";

type Labels = { inProgress: string };

// Fila del índice de proyectos: miniatura a la izquierda, texto a la derecha.
export function ProjectRow({ project, locale, index, labels }: { project: Project; locale: Locale; index: number; labels: Labels }) {
  const wip = project.status === "in-progress";

  return (
    <Link className={`prow${wip ? " prow--wip" : ""}`} href={`/${locale}/work/${project.slug}`}>
      <div className="prow__thumb">
        {project.cover ? (
          <RowPreview
            poster={project.cover.src}
            alt={project.cover.alt[locale]}
            video={project.video?.src}
            start={project.video?.previewStart}
          />
        ) : (
          <div className="wip-box"><span>{labels.inProgress}</span></div>
        )}
        {project.badge && <span className="chip"><i aria-hidden="true" />{project.badge[locale]}</span>}
      </div>
      <div className="prow__body">
        <div className="prow__meta">
          <span className="prow__num">{String(index + 1).padStart(2, "0")}</span>
          <span className="label">{project.kind[locale]}</span>
        </div>
        <h3>{project.title[locale]}</h3>
        <p>{project.summary[locale]}</p>
        <div className="tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
      <span className="prow__arrow" aria-hidden="true">→</span>
    </Link>
  );
}
