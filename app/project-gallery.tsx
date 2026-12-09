"use client";

import { useState } from "react";
import ProjectCard from "./project-card";
import type { Project } from "./project-types";

const filters = ["Semua", "Development", "AI / Data", "Creative", "Design"] as const;

type ProjectFilter = (typeof filters)[number];

export default function ProjectGallery({
  projects,
  defaultLimit,
}: {
  projects: readonly Project[];
  defaultLimit?: number;
}) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Semua");

  const filteredProjects = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) =>
      activeFilter === "Semua" ? true : project.category === activeFilter,
    );

  const visibleProjects =
    activeFilter === "Semua" && defaultLimit
      ? filteredProjects.slice(0, defaultLimit)
      : filteredProjects;

  return (
    <div className="project-gallery">
      <div
        className="project-filter"
        role="group"
        aria-label="Filter kategori proyek"
      >
        {filters.map((filter) => (
          <button
            className={activeFilter === filter ? "active" : ""}
            type="button"
            key={filter}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Menampilkan {visibleProjects.length} proyek untuk kategori {activeFilter}.
      </p>

      <div className="project-grid">
        {visibleProjects.map(({ project, index }) => (
          <div
            className="project-grid-item"
            key={`${activeFilter}-${project.title}`}
          >
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>
    </div>
  );
}
