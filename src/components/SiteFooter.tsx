import { profile } from "@/content/profile";
import { getDictionary } from "@/i18n/dictionaries";

export async function SiteFooter() {
  const t = await getDictionary();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <span>
          © {year} {profile.name}. {t.footer.rights}
        </span>
        <span className="site-footer__links">
          <a href={`mailto:${profile.email}`}>email</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">github</a>
        </span>
      </div>
    </footer>
  );
}
