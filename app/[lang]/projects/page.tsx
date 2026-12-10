import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary } from "../../dictionaries";
import { hasLocale, localePath } from "../../i18n";
import LanguageSwitch from "../../language-switch";
import { getAllProjects } from "../../project-data";
import CopyEmail from "../../copy-email";
import ProjectGallery from "../../project-gallery";
import { pageMetadata } from "../../seo";
import { mailto } from "../../site";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return pageMetadata(lang, "/projects");
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <a className="skip-link" href="#projects-content">
        {t.projects.skip}
      </a>

      <header className="projects-page-header">
        <nav className="shell projects-page-nav" aria-label={t.projects.navLabel}>
          <Link className="back-home" href={`${localePath(lang)}#projects`}>
            <span aria-hidden="true">←</span> {t.projects.home}
          </Link>
          <Link className="signature" href={localePath(lang)} aria-label={t.projects.home}>
            Vannesa<span>.</span>
          </Link>
          <LanguageSwitch locale={lang} label={t.nav.language} path="/projects" />
        </nav>
      </header>

      <main className="projects-page" id="projects-content">
        <section className="projects-page-hero">
          <div className="shell projects-page-intro">
            <div>
              <p className="eyebrow">
                {t.projects.pageEyebrow} <span aria-hidden="true">✦</span>
              </p>
              <h1>{t.projects.pageTitle}</h1>
            </div>
            <p>{t.projects.pageIntro}</p>
          </div>
        </section>

        <section className="projects projects-index-section" aria-labelledby="project-list">
          <div className="shell">
            <h2 className="sr-only" id="project-list">
              {t.projects.listLabel}
            </h2>
            <ProjectGallery projects={getAllProjects(lang)} text={t.gallery} />

            <aside className="contact-card projects-contact">
              <div>
                <p className="contact-card-label">{t.contact.cardLabel}</p>
                <h2>{t.contact.cardTitle}</h2>
              </div>
              <div className="contact-actions">
                <a className="button" href={mailto}>
                  {t.contact.email} <span aria-hidden="true">↗</span>
                </a>
                <CopyEmail text={t.contact.copy} />
              </div>
            </aside>
          </div>
        </section>
      </main>

      <footer className="projects-page-footer">
        <div className="shell projects-page-footer-inner">
          <span>© {new Date().getFullYear()} Vannesa Tania.</span>
          <span>{t.contact.built}</span>
        </div>
      </footer>
    </>
  );
}
