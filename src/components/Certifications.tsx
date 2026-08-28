import { Award } from "lucide-react";
import { certifications } from "../data/certifications";
import { useLanguage } from "../i18n/LanguageProvider";
import { withBase } from "../lib/paths";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  const { t } = useLanguage();

  return (
    <section id="certifications" className="section-shell py-24 md:py-32">
      <SectionHeading title={t.certs.title} subtitle={t.certs.subtitle} />

      <div className="mx-auto grid max-w-md gap-5">
        {certifications.map((cert, index) => {
          const copy = t.certs.items[cert.id];
          return (
            <Reveal key={cert.id} delay={0.06 * index}>
              <article className="glass flex h-full flex-col rounded-2xl p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5">
                  <Award className="h-6 w-6 text-blue-300" />
                </div>
                <h3 className="text-lg font-semibold text-white">{copy?.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{copy?.institution}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">{cert.date}</p>
                {cert.url ? (
                  <a
                    href={withBase(cert.url)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex pt-5 text-sm text-blue-300 hover:text-white"
                  >
                    {t.certs.view}
                  </a>
                ) : (
                  <span className="mt-auto inline-flex pt-5 text-sm text-slate-600">{t.certs.view}</span>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
