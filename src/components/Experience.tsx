import { experiences } from "../data/experience";
import { useLanguage } from "../i18n/LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const { t } = useLanguage();

  return (
    <section id="journey" className="section-shell py-24 md:py-32">
      <SectionHeading title={t.journey.title} subtitle={t.journey.subtitle} />

      <div className="relative mx-auto max-w-3xl">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-blue-600 via-sky-600 to-transparent md:left-1/2" />
        <ol className="space-y-8">
          {experiences.map((item, index) => {
            const copy = t.journey.items[item.id];
            return (
              <Reveal key={item.id} delay={0.05 * index}>
                <li className="relative grid gap-4 md:grid-cols-2">
                  <div className={index % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}>
                    <article className="glass rounded-2xl p-5">
                      <p className="gradient-text text-sm font-semibold">{item.year}</p>
                      <h3 className="mt-1 text-lg font-semibold text-white">{copy?.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{copy?.description}</p>
                    </article>
                  </div>
                  <span className="absolute left-4 top-6 h-3 w-3 -translate-x-1/2 rounded-full bg-blue-500 shadow-[0_0_16px_rgba(37,99,235,0.8)] md:left-1/2" />
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
