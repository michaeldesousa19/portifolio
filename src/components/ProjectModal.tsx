import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useLanguage } from "../i18n/LanguageProvider";
import type { Project } from "../types";
import { ProjectDemo } from "./demos/ProjectDemo";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduced = usePrefersReducedMotion();
  const { t } = useLanguage();
  const copy = project ? t.projects.items[project.id] : null;

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center px-3 py-4 sm:px-4 sm:py-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            aria-label={t.projects.closeAria}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-title"
            className="glass relative z-10 max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-3xl p-5 md:p-7"
            initial={reduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-blue-300">{project.category}</p>
                <h3 id="project-title" className="mt-1 text-2xl font-bold text-white md:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-slate-500">{t.projects.demo.interactive}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white"
                aria-label={t.projects.close}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <ProjectDemo id={project.id} />

            <p className="mt-5 text-sm leading-relaxed text-slate-300">{copy?.explain ?? project.description}</p>

            {project.features.length > 0 ? (
              <div className="mt-4">
                <p className="mb-2 text-[11px] uppercase tracking-[0.18em] text-slate-500">{t.projects.features}</p>
                <ul className="grid gap-1.5 text-sm text-slate-400 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-blue-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
                  {tech}
                </span>
              ))}
            </div>

            {project.liveDemo ? (
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={project.liveDemo}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-600 px-4 py-2 text-sm font-medium text-white"
                >
                  <ExternalLink className="h-4 w-4" />
                  {t.projects.liveDemo}
                </a>
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
