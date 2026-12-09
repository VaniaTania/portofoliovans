"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Project } from "./project-types";

type ProjectCardProps = {
  project: Project;
  index: number;
};

function ProjectVisual({
  color,
  label,
  image,
  title,
}: {
  color: string;
  label: string;
  image: string | null;
  title: string;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  if (image && !imageFailed) {
    return (
      <div className="project-visual project-photo">
        <Image
          src={image}
          alt={`Preview proyek ${title}`}
          fill
          sizes="(max-width: 620px) calc(100vw - 2.5rem), (max-width: 860px) 50vw, 400px"
          onError={() => setImageFailed(true)}
        />
        <span className="project-cover-label">{label}</span>
      </div>
    );
  }

  return (
    <div className={`project-visual visual-${color}`} aria-hidden="true">
      <span>{label}</span>
      <i className="visual-window" />
      <i className="visual-line visual-line-one" />
      <i className="visual-line visual-line-two" />
    </div>
  );
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = `project-modal-title-${index}`;

  useEffect(() => {
    return () => document.body.classList.remove("modal-open");
  }, []);

  function openModal() {
    dialogRef.current?.showModal();
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    dialogRef.current?.close();
  }

  function handleClose() {
    document.body.classList.remove("modal-open");
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  }

  return (
    <>
      <article className="project-card" data-reveal="scale">
        <ProjectVisual
          color={project.color}
          label={project.visual}
          image={project.image}
          title={project.title}
        />
        <div className="project-info">
          <p className="project-type">{project.type}</p>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <ul className="tag-list" aria-label="Teknologi dan keahlian">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <button
            className="project-detail-trigger"
            type="button"
            onClick={openModal}
            aria-haspopup="dialog"
          >
            <span>Detail proyek</span>
            <i aria-hidden="true">↗</i>
          </button>
        </div>
      </article>

      <dialog
        className="project-modal"
        ref={dialogRef}
        aria-labelledby={titleId}
        onClick={handleBackdropClick}
        onClose={handleClose}
      >
        <div className="project-modal-panel">
          <div className="project-modal-topbar">
            <p>PROJECT DETAILS</p>
            <button
              className="modal-close"
              type="button"
              onClick={closeModal}
              aria-label={`Tutup detail ${project.title}`}
            >
              ×
            </button>
          </div>

          <div className="project-modal-layout">
            <div className="project-modal-visual">
              <ProjectVisual
                color={project.color}
                label={project.visual}
                image={project.image}
                title={project.title}
              />
            </div>

            <div className="project-modal-content">
              <p className="project-type">{project.type}</p>
              <h3 id={titleId}>{project.title}</h3>
              <p className="project-modal-lead">{project.description}</p>

              <div className="project-modal-section">
                <span>Proyek ini</span>
                <p>{project.detail}</p>
              </div>

              <div className="project-modal-section">
                <span>Teknologi &amp; keahlian</span>
                <ul className="tag-list" aria-label="Teknologi dan keahlian proyek">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="project-modal-actions">
                <a
                  className="button"
                  href={`mailto:vannesatania06@gmail.com?subject=${encodeURIComponent(`Diskusi proyek ${project.title}`)}`}
                >
                  Diskusikan proyek <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
