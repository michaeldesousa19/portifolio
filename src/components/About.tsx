import { site } from "../data/site";
import { useLanguage } from "../i18n/LanguageProvider";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="section-shell py-24 md:py-32">
      <SectionHeading title={t.about.title} subtitle={t.about.subtitle} />

      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <Reveal>
            <h3 className="text-3xl font-bold md:text-4xl">
              <span className="gradient-text">{t.about.hello}</span>
              <span className="mt-2 block text-slate-100">{site.name}</span>
            </h3>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-base leading-relaxed text-slate-400 md:text-lg">{t.about.p1}</p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-base leading-relaxed text-slate-400 md:text-lg">{t.about.p2}</p>
          </Reveal>
          <Reveal delay={0.2} className="flex flex-wrap gap-2">
            {t.about.interests.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
              >
                {item}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.12} className="relative">
          <div className="glass overflow-hidden rounded-3xl p-6 md:p-8">
            <div className="mb-6">
              <p className="text-xl font-semibold text-white">{site.name}</p>
              <p className="text-sm text-slate-400">{t.about.role}</p>
              <p className="gradient-text text-sm font-medium">{t.about.studying}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-[12px] leading-7 text-slate-300">
              <p>
                <span className="text-blue-400">michael</span>
                <span className="text-slate-500">@lab</span>
                <span className="text-blue-300"> ~ %</span> whoami
              </p>
              <p className="text-slate-200">{t.about.whoami}</p>
              <p>
                <span className="text-blue-400">michael</span>
                <span className="text-slate-500">@lab</span>
                <span className="text-blue-300"> ~ %</span> focus
              </p>
              <p>{t.about.focus}</p>
              <p>
                <span className="text-blue-400">michael</span>
                <span className="text-slate-500">@lab</span>
                <span className="text-blue-300"> ~ %</span>
                <span className="ml-1 inline-block h-4 w-1.5 translate-y-0.5 bg-blue-500 animate-blink" />
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
