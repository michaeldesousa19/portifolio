import { ArrowRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { withBase } from "../lib/paths";
import type { Project } from "../types";
import { ProjectPreview } from "./ProjectPreview";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { t } = useLanguage();

  return (
    <article className="group relative">
      <div className="glass overflow-hidden rounded-[16px] transition duration-300 group-hover:-translate-y-1.5 group-hover:border-blue-400/50 group-hover:shadow-[0_0_36px_rgba(37,99,235,0.16)]">
        <div className="relative overflow-hidden">
          <img
            src={withBase(project.image)}
            alt=""
            className="aspect-[16/9] w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-3 bottom-3">
            <ProjectPreview id={project.id} compact />
          </div>
          <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/50 px-3 py-1 text-[11px] uppercase tracking-wider text-slate-200 backdrop-blur">
            {project.category}
          </span>
        </div>

        <div className="space-y-4 p-5">
          <div>
            <h3 className="bg-gradient-to-r from-blue-100 via-sky-200 to-blue-300 bg-clip-text text-xl font-semibold text-transparent">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">{project.description}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-end pt-1">
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10"
            >
              {t.projects.view}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
