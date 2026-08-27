import { useMemo, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { localizeProjects } from "../lib/localize";
import type { Project } from "../types";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const { t } = useLanguage();
  const items = useMemo(() => localizeProjects(t), [t]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = items.find((item) => item.id === selectedId) ?? null;

  return (
    <section id="projects" className="section-shell py-24 md:py-32">
      <SectionHeading title={t.projects.title} subtitle={t.projects.subtitle} />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((project, index) => (
          <Reveal key={project.id} delay={0.05 * (index % 3)}>
            <ProjectCard project={project} onOpen={(item: Project) => setSelectedId(item.id)} />
          </Reveal>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelectedId(null)} />
    </section>
  );
}
