"use client";

import { useState } from "react";
import type { Dictionary } from "./dictionaries";
import { fill } from "./i18n";
import ProjectCard from "./project-card";
import type { Project, ProjectCategory } from "./project-types";

type ProjectFilter = "all" | ProjectCategory;

const filters: readonly ProjectFilter[] = ["all", "development", "data", "creative", "design"];

export default function ProjectGallery({
  projects,
  text,
  defaultLimit,
}: {
  projects: readonly Project[];
  text: Dictionary["gallery"];
  defaultLimit?: number;
}) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all");

  const countByFilter = (filter: ProjectFilter) =>
    filter === "all"
      ? projects.length
      : projects.filter((project) => project.category === filter).length;

  const filteredProjects = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => activeFilter === "all" || project.category === activeFilter);

  const visibleProjects =
    activeFilter === "all" && defaultLimit
      ? filteredProjects.slice(0, defaultLimit)
      : filteredProjects;

  return (
    <div className="project-gallery">
      <div className="project-filter" role="group" aria-label={text.filterLabel}>
        {filters.map((filter) => (
          <button
            className={activeFilter === filter ? "active" : ""}
            type="button"
            key={filter}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
          >
            {text.filters[filter]} <span>{countByFilter(filter)}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {fill(text.status, {
          count: visibleProjects.length,
          category: text.filters[activeFilter],
        })}
      </p>

      <div className="project-grid">
        {visibleProjects.map(({ project, index }) => (
          <div className="project-grid-item" key={`${activeFilter}-${project.title}`}>
            <ProjectCard project={project} index={index} text={text} />
          </div>
        ))}
      </div>
    </div>
  );
}
