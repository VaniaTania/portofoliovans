import Link from "next/link";
import ProjectGallery from "./project-gallery";
import Icon from "./icons";
import HeroProfile from "./hero-profile";
import { getAllProjects } from "./project-data";
import { mediaRoutes, resolvePublicMedia } from "./portfolio-media";

const aboutFacts = [
  {
    icon: "education",
    number: "01",
    title: "Education",
    description: "Information System · Universitas Andalas",
  },
  {
    icon: "heart",
    number: "02",
    title: "I enjoy",
    description: "Coding, design, editing, and learning new things",
  },
  {
    icon: "bulb",
    number: "03",
    title: "I focus on",
    description: "Building useful things and meaningful ideas",
  },
  {
    icon: "leaf",
    number: "04",
    title: "Currently",
    description: "Learning more about AI, Web Development, and UI/UX",
  },
] as const;

const skillGroups = [
  {
    number: "01",
    title: "Development",
    tone: "purple",
    icon: "code",
    description:
      "Menerjemahkan ide menjadi aplikasi yang terstruktur, responsif, dan mudah digunakan.",
    skills: ["Python", "JavaScript", "PHP", "Kotlin"],
  },
  {
    number: "02",
    title: "Web & Data",
    tone: "aqua",
    icon: "database",
    description:
      "Membangun pengalaman web sekaligus mengolah data menjadi informasi yang bermakna.",
    skills: ["Laravel", "React", "MySQL", "NLP"],
  },
  {
    number: "03",
    title: "Design & Creative",
    tone: "pink",
    icon: "palette",
    description:
      "Menciptakan visual dan konten yang konsisten, komunikatif, serta terasa dekat dengan audiens.",
    skills: ["Figma", "Canva", "Video Editing", "Content Strategy"],
  },
] as const;

const experiences = [
  {
    period: "2024",
    organization: "HMSI UNAND",
    role: "Staf Dinas Media Informasi & Kreatif",
    mark: "H",
  },
  {
    period: "2024",
    organization: "BEM KM FTI UNAND",
    role: "Bendahara Dinas Media Informasi & Kreatif",
    mark: "B",
  },
  {
    period: "2025",
    organization: "SRE (Society of Renewable Energy) Sijunjung",
    role: "Staf Divisi Media Development",
    mark: "S",
  },
] as const;

export default function Home() {
  const profileImage = resolvePublicMedia(mediaRoutes.profile);
  const allProjects = getAllProjects();

  return (
    <main>
      <a className="skip-link" href="#content">
        Lewati ke konten
      </a>

      <header className="site-header">
        <nav className="nav shell" aria-label="Navigasi utama">
          <a className="signature" href="#top" aria-label="Kembali ke atas">
            Vannesa<span>.</span>
          </a>
          <div className="nav-links">
            <a href="#top">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
          <a
            className="button button-small"
            href="mailto:vannesatania06@gmail.com"
          >
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <div id="content">
        <section className="hero shell" id="top">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-pill">
              HELLO, I&apos;M <span aria-hidden="true">✦</span>
            </p>
            <h1>
              Vannesa
              <br />
              Tania<span className="title-dot">.</span>
            </h1>
            <p className="hero-role">
              Information System Student
              <br />
              &amp; Creative Digital Enthusiast
            </p>
            <p className="intro">
              Saya suka membangun solusi digital, mengeksplorasi data, dan
              bercerita melalui visual. Selalu belajar hal baru dan menciptakan
              sesuatu yang bermanfaat.
            </p>
            <div className="hero-actions">
              <a className="button" href="#projects">
                Lihat proyek <span aria-hidden="true">→</span>
              </a>
              <a className="button button-secondary" href="#about">
                Tentang saya
              </a>
            </div>
            <div className="social-row" aria-label="Tautan sosial">
              <a
                href="https://www.linkedin.com/in/vannesa-tania-6b3940287/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Vannesa Tania"
              >
                <Icon name="linkedin" />
              </a>
              <a
                href="https://github.com/VaniaTania"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Vannesa Tania"
              >
                <Icon name="github" />
              </a>
              <a href="mailto:vannesatania06@gmail.com" aria-label="Kirim email">
                <Icon name="mail" />
              </a>
            </div>
          </div>

          <div
            className="hero-art"
            role="img"
            aria-label="Ilustrasi profil Vannesa"
          >
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <HeroProfile src={profileImage} />
            <p className="note note-top">
              I build, design,
              <br />
              and create things
              <br />
              through technology. <span>♡</span>
            </p>
            <div className="hero-tags" aria-hidden="true">
              <span>⌘ Web Development</span>
              <span>✦ UI/UX &amp; Design</span>
              <span>▥ Data &amp; AI</span>
              <span>▹ Creative Media</span>
            </div>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="shell about-inner">
            <div className="section-heading about-heading" data-reveal="left">
              <p className="eyebrow">
                ABOUT ME <span aria-hidden="true">✦</span>
              </p>
              <h2>A little about me</h2>
              <p className="about-copy">
                Mahasiswa Fakultas Teknologi Informasi di Universitas Andalas yang
                memiliki ketertarikan pada pengembangan teknologi, desain,
                data, dan konten kreatif. Saya percaya teknologi dan kreativitas
                dapat berjalan beriringan untuk memberikan dampak positif.
              </p>
            </div>
            <div className="about-facts">
              {aboutFacts.map((fact) => (
                <article key={fact.number} data-reveal="up">
                  <span className="fact-icon" aria-hidden="true">
                    <Icon name={fact.icon} />
                  </span>
                  <b>{fact.number}</b>
                  <strong>{fact.title}</strong>
                  <p>{fact.description}</p>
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
                  SELECTED PROJECTS <span aria-hidden="true">✦</span>
                </p>
                <h2>Things I&apos;ve Built &amp; Created</h2>
              </div>
            </div>

            <ProjectGallery projects={allProjects} defaultLimit={6} />

            <div className="projects-cta">
              <Link className="button button-soft" href="/projects">
                Lihat semua proyek <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <div className="shell skills-inner">
            <div className="section-heading" data-reveal="left">
              <p className="eyebrow">
                MY SKILLS <span aria-hidden="true">✦</span>
              </p>
              <h2>
                Things I&apos;m
                <br />
                Good At
              </h2>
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
                  <ul className="skill-tags" aria-label={`Keahlian ${group.title}`}>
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
                EXPERIENCE &amp; ORGANIZATIONS <span aria-hidden="true">✦</span>
              </p>
              <h2>
                Places I&apos;ve
                <br />
                Learned &amp; Grown
              </h2>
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
                LET&apos;S CONNECT <span aria-hidden="true">✦</span>
              </p>
              <h2>
                Have a project in
                <br />
                mind? Let&apos;s talk!
              </h2>
            </div>
            <address className="contact-links" data-reveal="up">
              <span>
                <Icon name="location" /> <span>Padang, Indonesia</span>
              </span>
              <a href="mailto:vannesatania06@gmail.com">
                <Icon name="mail" /> <span>vannesatania06@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/in/vannesa-tania-6b3940287/"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" />
                <span>linkedin.com/in/vannesa-tania</span>
              </a>
              <a
                href="https://github.com/VaniaTania"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="github" />
                <span>github.com/VaniaTania</span>
              </a>
            </address>
            <div className="contact-card" data-reveal="right">
              <p className="contact-card-label">Punya ide atau peluang kolaborasi?</p>
              <h3>Mari membuat sesuatu yang bermanfaat bersama.</h3>
              <a className="button" href="mailto:vannesatania06@gmail.com">
                Kirim email <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <footer className="shell contact-footer" data-reveal="up">
            <span>© {new Date().getFullYear()} Vannesa Tania. All rights reserved.</span>
            <span>Designed &amp; built with ♡</span>
          </footer>
        </section>
      </div>
    </main>
  );
}
