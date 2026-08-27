import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { useLanguage } from "../i18n/LanguageProvider";

type Phase = "typing" | "hold" | "fade";

function Caret() {
  return <span className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 bg-blue-500 animate-blink" />;
}

export function HeroTerminal() {
  const { t, locale } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const lines = t.terminal.lines;
  const readyLine = t.terminal.readyLine;
  const [done, setDone] = useState<string[]>(reduced ? lines : []);
  const [line, setLine] = useState(0);
  const [chars, setChars] = useState(0);
  const [phase, setPhase] = useState<Phase>(reduced ? "hold" : "typing");

  useEffect(() => {
    setDone(reduced ? lines : []);
    setLine(0);
    setChars(0);
    setPhase(reduced ? "hold" : "typing");
  }, [locale, lines, reduced]);

  useEffect(() => {
    if (reduced) return;

    if (phase === "hold") {
      const hold = window.setTimeout(() => setPhase("fade"), 2400);
      return () => window.clearTimeout(hold);
    }

    if (phase === "fade") {
      const reset = window.setTimeout(() => {
        setDone([]);
        setLine(0);
        setChars(0);
        setPhase("typing");
      }, 1500);
      return () => window.clearTimeout(reset);
    }

    const current = lines[line];
    if (!current) {
      setPhase("hold");
      return;
    }

    if (chars < current.length) {
      const type = window.setTimeout(() => setChars((value) => value + 1), current[chars] === "█" ? 70 : 46);
      return () => window.clearTimeout(type);
    }

    const next = window.setTimeout(() => {
      setDone((value) => [...value, current]);
      setLine((value) => value + 1);
      setChars(0);
    }, 420);

    return () => window.clearTimeout(next);
  }, [chars, line, lines, phase, reduced]);

  const live = phase === "typing" && lines[line] ? lines[line].slice(0, chars) : "";
  const showCursor = phase !== "fade";

  return (
    <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[420px] lg:h-[560px]">
      <div className="absolute h-72 w-72 rounded-full bg-gradient-to-br from-blue-600/6 to-sky-600/6 blur-3xl animate-pulse-glow sm:h-[28rem] sm:w-[28rem]" />

      <div className="relative w-full max-w-[34rem]">
        <div className="absolute -inset-6 rounded-[28px] bg-gradient-to-r from-blue-600/6 to-sky-600/6 blur-2xl" />

        <div className="glass relative overflow-hidden rounded-[22px] shadow-[0_0_50px_rgba(29,78,216,0.07)]">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <span className="flex gap-1.5" aria-hidden>
              <i className="block h-2.5 w-2.5 rounded-full bg-blue-400/80" />
              <i className="block h-2.5 w-2.5 rounded-full bg-amber-300/80" />
              <i className="block h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </span>
            <p className="flex-1 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400 sm:text-[11px]">
              {t.terminal.header}
            </p>
            <span className="hidden font-mono text-[10px] text-emerald-400/80 sm:inline">{t.terminal.live}</span>
          </div>

          <div className="relative min-h-[220px] bg-black/35 px-5 py-5 sm:min-h-[280px] sm:px-6 sm:py-6">
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_3px] opacity-40" />

            <div
              className={`relative font-mono text-[12px] leading-7 text-slate-200 sm:text-[13.5px] sm:leading-8 ${
                phase === "fade" ? "opacity-0" : "opacity-100"
              }`}
              style={{ transition: "opacity 1.4s ease" }}
              aria-hidden
            >
              {done.map((item, index) => {
                const last = index === done.length - 1 && !live;
                return (
                  <p key={`${locale}-${item}`}>
                    <span className="text-blue-400">{">"}</span>{" "}
                    <span className={item.includes("█") ? "text-blue-200" : undefined}>{item}</span>
                    {item === readyLine ? (
                      <span className="text-blue-300 animate-blink">_</span>
                    ) : last && showCursor ? (
                      <Caret />
                    ) : null}
                  </p>
                );
              })}

              {live ? (
                <p>
                  <span className="text-blue-400">{">"}</span>{" "}
                  <span className={live.includes("█") ? "text-blue-200" : undefined}>{live}</span>
                  {showCursor ? <Caret /> : null}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
