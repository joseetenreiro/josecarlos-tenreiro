import type { Metadata } from "next";
import { ProjectRow } from "@/components/ProjectRow";
import { projects } from "@/content/projects";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { pageAlternates } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  return { title: t.work.title, description: t.work.lede, alternates: pageAlternates(locale, "/work") };
}

export default async function WorkPage() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);

  return (
    <div className="wrap page">
      <header className="page__head">
        <h1>{t.work.title}</h1>
        <p>{t.work.lede}</p>
      </header>
      <div className="index">
        {projects.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} locale={locale} labels={{ inProgress: t.work.inProgress }} />
        ))}
      </div>
    </div>
  );
}
