import type { Metadata } from "next";
import Link from "next/link";
import ProjectGallery from "../project-gallery";
import { getAllProjects } from "../project-data";

export const metadata: Metadata = {
  title: "Projects | Vannesa Tania",
  description:
    "Kumpulan proyek development, data, design, dan creative media Vannesa Tania.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <>
      <a className="skip-link" href="#projects-content">
        Lewati ke daftar proyek
      </a>

      <header className="projects-page-header">
        <nav className="shell projects-page-nav" aria-label="Navigasi proyek">
          <Link className="signature" href="/" aria-label="Kembali ke beranda">
            Vannesa<span>.</span>
          </Link>
          <Link className="back-home" href="/#projects">
            <span aria-hidden="true">←</span> Kembali ke beranda
          </Link>
        </nav>
      </header>

      <main className="projects-page" id="projects-content">
        <section className="shell projects-page-hero">
          <p className="eyebrow">
            ALL PROJECTS <span aria-hidden="true">✦</span>
          </p>
          <div className="projects-page-intro">
            <h1>
              Projects, experiments
              <br />
              &amp; creative work.
            </h1>
            <p>
              Jelajahi karya development, data, design organisasi, dan creative
              media. Gunakan filter untuk menemukan kategori yang ingin dilihat.
            </p>
          </div>
        </section>

        <section className="projects projects-index-section" aria-label="Daftar seluruh proyek">
          <div className="shell">
            <ProjectGallery projects={projects} />
          </div>
        </section>
      </main>

      <footer className="projects-page-footer">
        <div className="shell projects-page-footer-inner">
          <span>© {new Date().getFullYear()} Vannesa Tania.</span>
          <a href="mailto:vannesatania06@gmail.com">
            Mari berkolaborasi <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </>
  );
}
