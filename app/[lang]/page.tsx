import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyEmail from "../copy-email";
import { getDictionary } from "../dictionaries";
import { fill, hasLocale, localePath } from "../i18n";
import Icon from "../icons";
import LanguageSwitch from "../language-switch";
import MobileMenu from "../mobile-menu";
import { mediaRoutes } from "../portfolio-media";
import { getAllProjects } from "../project-data";
import ProjectGallery from "../project-gallery";
import { pageMetadata } from "../seo";
import { mailto, site } from "../site";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return pageMetadata(lang, "");
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  const heroSkills = [
    { icon: "code", title: "Web Development", detail: "Laravel, React" },
    { icon: "palette", title: "UI/UX & Design", detail: "Figma, Canva" },
    { icon: "database", title: "Data & AI", detail: "Python, NLP" },
    { icon: "video", title: "Creative Media", detail: t.hero.creativeDetail },
  ] as const;

  const aboutFacts = [
    { icon: "education", ...t.about.education },
    { icon: "heart", ...t.about.likes },
    { icon: "bulb", ...t.about.focus },
    { icon: "leaf", ...t.about.learning },
  ] as const;

  const skillGroups = [
    {
      number: "01",
      title: "Development",
      tone: "purple",
      icon: "code",
      description: t.skills.development,
      skills: ["Python", "JavaScript", "PHP", "Kotlin"],
    },
    {
      number: "02",
      title: "Web & Data",
      tone: "aqua",
      icon: "database",
      description: t.skills.data,
      skills: ["Laravel", "React", "MySQL", "NLP"],
    },
    {
      number: "03",
      title: "Design & Creative",
      tone: "pink",
      icon: "palette",
      description: t.skills.design,
      skills: ["Figma", "Canva", "Video Editing", "Content Strategy"],
    },
  ] as const;

  const experiences = [
    { period: "2024", organization: "HMSI UNAND", role: t.experience.hmsi, mark: "H" },
    { period: "2024", organization: "BEM KM FTI UNAND", role: t.experience.bem, mark: "B" },
    {
      period: "2025",
      organization: "SRE (Society of Renewable Energy) Sijunjung",
      role: t.experience.sre,
      mark: "S",
    },
  ] as const;

  return (
    <>
      <a className="skip-link" href="#content">
        {t.nav.skip}
      </a>

      <header className="site-header">
        <nav className="nav shell" aria-label={t.nav.label}>
          <a className="signature" href="#top" aria-label={t.nav.top}>
            Vannesa<span>.</span>
          </a>
          <div className="nav-links">
            {t.nav.links.map(({ href, label }) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <LanguageSwitch locale={lang} label={t.nav.language} />
            <a className="button button-small" href={mailto}>
              {t.nav.cta} <span aria-hidden="true">↗</span>
            </a>
            <MobileMenu nav={t.nav} />
          </div>
        </nav>
      </header>

      <main id="content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <h1>
              Vannesa Tania<span className="title-dot">.</span>
            </h1>
            <p>
              {t.hero.intro}
            </p>
            <div className="hero-actions">
              <a className="pill-button pill-button-dark" href="#projects">
                {t.hero.projects}
              </a>
              <a className="pill-button" href={mailto}>
                {t.hero.contact}
              </a>
              <div className="social-row" aria-label={t.hero.social}>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Vannesa Tania"
                >
                  <Icon name="linkedin" />
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Vannesa Tania"
                >
                  <Icon name="github" />
                </a>
                <a href={mailto} aria-label={t.hero.email}>
                  <Icon name="mail" />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-stage">
            <ul className="hero-tags" aria-label={t.hero.tags}>
              {heroSkills.map((skill) => (
                <li key={skill.title}>
                  <Icon name={skill.icon} />
                  <div>
                    <strong>{skill.title}</strong>
                    <span>{skill.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
            <Image
              className="hero-portrait"
              src={mediaRoutes.cutout}
              alt={t.hero.photo}
              width={1200}
              height={1291}
              sizes="560px"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </section>

        <section className="about section" id="about">
          <div className="shell about-inner">
            <div data-reveal="left">
              <p className="eyebrow">
                {t.about.eyebrow} <span aria-hidden="true">✦</span>
              </p>
              <h2>{t.about.title}</h2>
              <p className="about-copy">
                {t.about.copy}
              </p>
            </div>

            <div className="about-facts">
              {aboutFacts.map((fact, index) => (
                <article key={fact.title} data-reveal="up">
                  <span className="fact-icon" aria-hidden="true">
                    <Icon name={fact.icon} />
                  </span>
                  <div>
                    <b aria-hidden="true">0{index + 1}</b>
                    <strong>{fact.title}</strong>
                    <p>{fact.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="shell">
            <div className="section-top" data-reveal="up">
              <div>
                <p className="eyebrow">
                  {t.projects.eyebrow} <span aria-hidden="true">✦</span>
                </p>
                <h2>{t.projects.title}</h2>
              </div>
            </div>

            <ProjectGallery projects={getAllProjects(lang)} text={t.gallery} defaultLimit={6} />

            <div className="projects-cta">
              <Link className="button" href={localePath(lang, "/projects")}>
                {t.projects.all} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="shell skills-inner">
            <div className="section-heading" data-reveal="left">
              <p className="eyebrow">
                {t.skills.eyebrow} <span aria-hidden="true">✦</span>
              </p>
              <h2>{t.skills.title}</h2>
            </div>
            <div className="skill-showcase">
              {skillGroups.map((group) => (
                <article
                  className={`skill-card ${group.tone}`}
                  key={group.title}
                  data-reveal="up"
                >
                  <div className="skill-card-top">
                    <span className="skill-icon" aria-hidden="true">
                      <Icon name={group.icon} />
                    </span>
                    <span className="skill-number">{group.number}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul className="skill-tags" aria-label={fill(t.skills.listLabel, { title: group.title })}>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="shell experience-inner">
            <div data-reveal="left">
              <p className="eyebrow">
                {t.experience.eyebrow} <span aria-hidden="true">✦</span>
              </p>
              <h2>{t.experience.title}</h2>
            </div>
            <div className="timeline">
              {experiences.map((experience) => (
                <article key={experience.organization} data-reveal="up">
                  <span className="timeline-mark" aria-hidden="true">
                    {experience.mark}
                  </span>
                  <div>
                    <b>{experience.period}</b>
                    <strong>{experience.organization}</strong>
                    <p>{experience.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="shell contact-inner">
            <div data-reveal="left">
              <p className="eyebrow">
                {t.contact.eyebrow} <span aria-hidden="true">✦</span>
              </p>
              <h2>{t.contact.title}</h2>
            </div>
            <address className="contact-links" data-reveal="up">
              <span>
                <Icon name="location" /> <span>Padang, Indonesia</span>
              </span>
              <a href={mailto}>
                <Icon name="mail" /> <span>{site.email}</span>
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" />
                <span>linkedin.com/in/vannesa-tania</span>
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="github" />
                <span>github.com/VaniaTania</span>
              </a>
            </address>
            <div className="contact-card" data-reveal="right">
              <p className="contact-card-label">{t.contact.cardLabel}</p>
              <h3>{t.contact.cardTitle}</h3>
              <div className="contact-actions">
                <a className="button" href={mailto}>
                  {t.contact.email} <span aria-hidden="true">↗</span>
                </a>
                <CopyEmail text={t.contact.copy} />
              </div>
            </div>
          </div>

          <footer className="shell contact-footer" data-reveal="up">
            <span>© {new Date().getFullYear()} Vannesa Tania. {t.contact.rights}</span>
            <span>{t.contact.built}</span>
          </footer>
        </section>
      </main>
    </>
  );
}
