import { skillGroups } from "../data/skills";
import { useLanguage } from "../i18n/LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TechIcon } from "./TechIcon";

export function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section-shell py-24 md:py-32">
      <SectionHeading title={t.skills.title} subtitle={t.skills.subtitle} />

      <div className="space-y-12">
        {skillGroups.map((group, groupIndex) => {
          const copy = t.skills.groups[group.id];
          return (
            <div key={group.id}>
              <Reveal delay={0.04 * groupIndex}>
                <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-slate-400">
                  {copy?.title ?? group.id}
                </h3>
              </Reveal>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {group.items.map((skill, index) => (
                  <Reveal key={`${group.id}-${skill.name}`} delay={0.03 * index}>
                    <article className="group glass flex h-full flex-col items-center rounded-2xl p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_0_28px_rgba(37,99,235,0.16)]">
                      <div className="relative mb-3">
                        <span className="absolute -inset-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-600 opacity-0 blur transition duration-300 group-hover:opacity-40" />
                        <TechIcon name={skill.icon} className="relative h-12 w-12" />
                      </div>
                      <h4 className="text-sm font-semibold text-slate-100">{skill.name}</h4>
                      <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                        {copy?.items[skill.name] ?? ""}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
