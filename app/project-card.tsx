"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import type { Dictionary } from "./dictionaries";
import { fill } from "./i18n";
import ProjectCover from "./project-cover";
import type { Project } from "./project-types";
import { mailto } from "./site";

type ProjectCardProps = {
  project: Project;
  index: number;
  text: Dictionary["gallery"];
};

export default function ProjectCard({ project, index, text }: ProjectCardProps) {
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
      <article className="project-card">
        <ProjectCover
          project={project}
          alt={fill(text.preview, { title: project.title })}
          sizes="(max-width: 620px) 100vw, (max-width: 860px) 50vw, 400px"
        />
        <div className="project-info">
          <p className="project-type">{project.type}</p>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          <ul className="tag-list" aria-label={text.tags}>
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
            <span>{text.detail}</span>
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
            <p>{text.modalLabel}</p>
            <button
              className="modal-close"
              type="button"
              onClick={closeModal}
              aria-label={fill(text.close, { title: project.title })}
            >
              ×
            </button>
          </div>

          <div className="project-modal-layout">
            <div className="project-modal-visual">
              <ProjectCover
          project={project}
          alt={fill(text.preview, { title: project.title })}
          sizes="(max-width: 620px) 100vw, (max-width: 860px) 50vw, 400px"
        />
            </div>

            <div className="project-modal-content">
              <p className="project-type">{project.type}</p>
              <h3 id={titleId}>{project.title}</h3>
              <p className="project-modal-lead">{project.description}</p>

              <div className="project-modal-section">
                <span>{text.about}</span>
                <p>{project.detail}</p>
              </div>

              <div className="project-modal-section">
                <span>{text.tags}</span>
                <ul className="tag-list" aria-label={text.tags}>
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>

              <div className="project-modal-actions">
                {project.repo && (
                  <a className="button" href={project.repo} target="_blank" rel="noreferrer">
                    {text.code} <span aria-hidden="true">↗</span>
                  </a>
                )}
                <a
                  className={project.repo ? "button button-soft" : "button"}
                  href={`${mailto}?subject=${encodeURIComponent(fill(text.subject, { title: project.title }))}`}
                >
                  {text.discuss} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
