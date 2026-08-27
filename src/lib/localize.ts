import { projects, type ProjectBase } from "../data/projects";
import type { Dictionary } from "../i18n/types";
import type { Project } from "../types";

export function localizeProjects(t: Dictionary): Project[] {
  return projects.map((project: ProjectBase) => {
    const copy = t.projects.items[project.id];
    return {
      ...project,
      title: copy?.title ?? project.id,
      category: copy?.category ?? "",
      description: copy?.description ?? "",
      features: copy?.features ?? [],
    };
  });
}
