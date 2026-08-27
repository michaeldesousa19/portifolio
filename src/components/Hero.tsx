import { ArrowUpRight, Instagram, Mail, Phone, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "../data/site";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useLanguage } from "../i18n/LanguageProvider";
import { HeroTerminal } from "./HeroTerminal";
import { Reveal } from "./Reveal";

const socialIcons = {
  instagram: Instagram,
  email: Mail,
  phone: Phone,
};

export function Hero() {
  const { t, locale } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const phrases = t.hero.phrases;
  const [text, setText] = useState(reduced ? phrases[0] : "");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    setPhraseIndex(0);
    setCharIndex(0);
    setTyping(true);
    setText(reduced ? phrases[0] : "");
  }, [locale, phrases, reduced]);

  useEffect(() => {
    if (reduced) return;

    const current = phrases[phraseIndex] ?? "";
    let delay = 78;

    if (typing && charIndex >= current.length) delay = 1600;
    else if (!typing && charIndex === 0) delay = 220;
    else if (!typing) delay = 38;

    const timeout = window.setTimeout(() => {
      if (typing) {
        if (charIndex < current.length) {
          setText(current.slice(0, charIndex + 1));
          setCharIndex((value) => value + 1);
          return;
        }
        setTyping(false);
        return;
      }

      if (charIndex > 0) {
        setText(current.slice(0, charIndex - 1));
        setCharIndex((value) => value - 1);
        return;
      }

      setTyping(true);
      setPhraseIndex((value) => (value + 1) % phrases.length);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [charIndex, phraseIndex, phrases, reduced, typing]);

  return (
    <section id="home" className="section-shell relative min-h-screen overflow-hidden pt-20">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center gap-10 lg:flex-row lg:justify-between lg:gap-16">
        <div className="w-full space-y-6 lg:w-1/2">
          <Reveal>
            <div className="relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs font-medium backdrop-blur-xl sm:text-sm">
              <span className="absolute -inset-0.5 -z-10 rounded-full bg-gradient-to-r from-blue-600 to-sky-600 opacity-30 blur" />
              <Sparkles className="h-4 w-4 text-sky-400" aria-hidden />
              <span className="gradient-text">
                {site.age} · {t.hero.available}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-sm uppercase tracking-[0.28em] text-slate-400">{t.hero.hello}</p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-6xl xl:text-7xl">
              <span className="relative inline-block">
                <span className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-sky-600 opacity-20 blur-2xl" />
                <span className="soft-title relative">{site.name}</span>
              </span>
            </h1>
            <p className="mt-3 text-2xl font-bold sm:text-4xl lg:text-5xl">
              <span className="gradient-text">{t.hero.title}</span>
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="flex min-h-8 items-center text-lg text-slate-200 md:text-2xl">
              {text}
              <span className="ml-1 inline-block h-6 w-[3px] bg-gradient-to-t from-blue-600 to-sky-600 animate-blink" />
            </p>
            <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-slate-400 md:text-lg">
              {t.hero.description}
            </p>
          </Reveal>

          <Reveal delay={0.24} className="flex flex-wrap gap-3">
            <a href="#projects" className="group relative min-w-[168px]">
              <span className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#3b82f6] opacity-60 blur-md transition duration-500 group-hover:opacity-95" />
              <span className="relative flex h-11 items-center justify-center gap-2 overflow-hidden rounded-lg border border-white/10 bg-[#030712] px-4 text-sm font-medium text-white">
                {t.hero.viewProjects}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </a>
            <a
              href="#contact"
              className="flex h-11 min-w-[168px] items-center justify-center rounded-lg border border-blue-500/70 bg-transparent px-4 text-sm font-medium text-blue-200 transition hover:bg-blue-500/10"
            >
              {t.hero.contact}
            </a>
          </Reveal>

          <Reveal delay={0.3} className="hidden gap-3 sm:flex">
            {site.socials
              .filter((item) => item.id in socialIcons)
              .map((item) => {
                const Icon = socialIcons[item.id as keyof typeof socialIcons];
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t.contact.socials[item.id]}
                    className="group relative p-2"
                  >
                    <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-sky-600 opacity-20 blur transition group-hover:opacity-40" />
                    <span className="relative flex rounded-xl border border-white/10 bg-black/50 p-2 backdrop-blur-xl">
                      <Icon className="h-5 w-5 text-slate-400 transition group-hover:text-white" />
                    </span>
                  </a>
                );
              })}
          </Reveal>
        </div>

        <Reveal delay={0.18} className="relative flex w-full items-center justify-center lg:w-1/2" x={24} y={0}>
          <HeroTerminal />
        </Reveal>
      </div>

      <div className="grid gap-5 pb-20 md:grid-cols-3">
        {t.hero.stats.map((stat, index) => (
          <Reveal key={stat.index} delay={0.08 * index}>
            <article className="group glass relative overflow-hidden rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:shadow-[0_0_40px_rgba(37,99,235,0.14)]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-sky-600/10 opacity-50 transition group-hover:opacity-80" />
              <div className="relative">
                <p className="text-4xl font-bold text-white md:text-5xl">{stat.index}</p>
                <p className="mt-3 text-sm uppercase tracking-[0.2em] text-slate-300">{stat.label}</p>
                <p className="mt-1 text-sm text-slate-400">{stat.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
