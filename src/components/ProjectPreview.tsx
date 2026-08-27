import { Shield, Wifi } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageProvider";
import { cn } from "../lib/cn";

interface ProjectPreviewProps {
  id: string;
  compact?: boolean;
}

export function ProjectPreview({ id, compact = false }: ProjectPreviewProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/10 bg-[#0a121f]/90 shadow-[0_0_24px_rgba(29,78,216,0.14)]",
        compact ? "h-[132px]" : "h-[240px] sm:h-[280px]",
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_3px] opacity-30" />
      <div className={cn("relative h-full", compact ? "p-2.5 text-[9px]" : "p-4 text-xs")}>
        {id === "sentinel-vision" ? <CamerasDemo compact={compact} /> : null}
        {id === "fraud-localizer" ? <FraudDemo compact={compact} /> : null}
        {id === "aegis-guard" ? <AegisDemo compact={compact} /> : null}
        {id === "black-watch" ? <WatchDemo compact={compact} /> : null}
        {id === "vulnerability-checker" ? <ScannerDemo compact={compact} /> : null}
      </div>
    </div>
  );
}

function CamerasDemo({ compact }: { compact: boolean }) {
  const { t } = useLanguage();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((value) => value + 1), 1600);
    return () => window.clearInterval(id);
  }, []);

  const cams = [
    { name: "entrada", mark: tick % 3 !== 2, label: t.projects.demo.known },
    { name: "hall", mark: false, label: t.projects.demo.unknown },
    { name: "garagem", mark: tick % 2 === 0, label: t.projects.demo.known },
    { name: "fundos", mark: false, label: t.projects.demo.unknown },
  ];

  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between text-slate-400">
        <span className="tracking-[0.18em]">{t.projects.preview}</span>
        <span className="flex items-center gap-1 text-emerald-400">
          <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          {t.projects.demo.live}
        </span>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-1.5">
        {cams.slice(0, compact ? 2 : 4).map((cam) => (
          <div key={cam.name} className="relative overflow-hidden rounded-lg bg-blue-950/50">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-sky-600/10" />
            {cam.mark ? (
              <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-blue-300/80" />
            ) : null}
            <div className="absolute inset-x-1 bottom-1 flex justify-between text-[8px] uppercase text-slate-300">
              <span>{cam.name}</span>
              <span className={cam.mark ? "text-blue-300" : "text-blue-300"}>{cam.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FraudDemo({ compact }: { compact: boolean }) {
  const { t } = useLanguage();
  const [score, setScore] = useState(42);

  useEffect(() => {
    const id = window.setInterval(() => {
      setScore((value) => (value > 70 ? 28 : value + 18));
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  const risk = score > 65 ? "high" : score > 40 ? "mid" : "low";

  return (
    <div className="flex h-full gap-3">
      <div className="flex flex-1 flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2">
        <div className="h-2 w-2/3 rounded bg-blue-500/50" />
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded bg-white/10" />
          <div className="h-1.5 w-5/6 rounded bg-white/10" />
          <div className="h-1.5 w-4/6 rounded bg-white/10" />
        </div>
        <div className="h-8 rounded bg-blue-600/15" />
      </div>
      <div className="flex w-[38%] flex-col items-center justify-center rounded-lg border border-white/10 bg-black/30">
        <p className="text-[8px] uppercase tracking-widest text-slate-500">{t.projects.demo.score}</p>
        <p className="text-2xl font-bold text-white">{score}</p>
        <p
          className={cn(
            "mt-1 text-[8px] uppercase",
            risk === "high" ? "text-blue-300" : risk === "mid" ? "text-amber-300" : "text-emerald-300",
          )}
        >
          {t.projects.demo.risk}
        </p>
        {!compact ? (
          <div className="mt-2 h-1 w-16 overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-blue-500 transition-all" style={{ width: `${score}%` }} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

function AegisDemo({ compact }: { compact: boolean }) {
  const { t } = useLanguage();
  const [ok, setOk] = useState(true);

  useEffect(() => {
    const id = window.setInterval(() => setOk((value) => !value), 2200);
    return () => window.clearInterval(id);
  }, []);

  const rows = ["explorer.exe", "chrome.exe", "aegis-service"];

  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-slate-300">
          <Shield className="h-3.5 w-3.5 text-blue-300" />
          Aegis
        </span>
        <span className={ok ? "text-emerald-300" : "text-amber-300"}>
          {ok ? t.projects.demo.protected : t.projects.demo.threats}
        </span>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-1.5">
        {["CPU", "RAM", "I/O"].map((label, index) => (
          <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-1.5">
            <p className="text-[8px] text-slate-500">{label}</p>
            <p className="font-semibold text-white">{[12, 34, 8][index] + (ok ? 0 : 9)}%</p>
          </div>
        ))}
      </div>
      <div className="space-y-1">
        {rows.slice(0, compact ? 2 : 3).map((row, index) => (
          <div key={row} className="flex items-center justify-between rounded bg-white/5 px-2 py-1 text-slate-300">
            <span>{row}</span>
            <span className={index === 2 && !ok ? "text-amber-300" : "text-emerald-400"}>●</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function WatchDemo({ compact }: { compact: boolean }) {
  const { t } = useLanguage();
  const names = ["nova", "lupie", "aegis", "orbit", "kairo"];
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setStep((value) => (value + 1) % names.length), 1200);
    return () => window.clearInterval(id);
  }, [names.length]);

  const rows = names.slice(0, compact ? 3 : 5).map((name, index) => ({
    name,
    free: (index + step) % 2 === 0,
  }));

  return (
    <div className="flex h-full overflow-hidden rounded-lg border border-blue-500/20">
      <div className="flex w-[42%] flex-col gap-1.5 border-r border-blue-500/15 bg-[#0d1826]/80 p-2">
        <div className="flex items-center justify-between">
          <span className="font-semibold tracking-wide text-blue-200">Username Taken</span>
          <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        </div>
        <div className="rounded-md border border-blue-500/20 bg-black/40 px-1.5 py-1 text-slate-400">
          len 4–6
        </div>
        {!compact ? (
          <div className="grid grid-cols-3 gap-1 text-[8px]">
            {["abc", "123", "_"].map((item) => (
              <span key={item} className="rounded bg-blue-500/20 py-0.5 text-center text-blue-200">
                {item}
              </span>
            ))}
          </div>
        ) : null}
        <div className="mt-auto rounded-md bg-gradient-to-r from-blue-600 to-sky-700 py-1 text-center font-semibold text-white">
          {t.projects.demo.live}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 bg-black/25 p-2">
        {rows.map((row) => (
          <div
            key={row.name}
            className={cn(
              "flex items-center justify-between rounded-md px-2 py-1",
              row.free ? "bg-emerald-400/10" : "bg-white/5",
            )}
          >
            <span className="text-slate-200">@{row.name}</span>
            <span className={row.free ? "text-emerald-300" : "text-slate-500"}>
              {row.free ? t.projects.demo.available : t.projects.demo.taken}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScannerDemo({ compact }: { compact: boolean }) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(24);

  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((value) => (value >= 100 ? 18 : value + 14));
    }, 900);
    return () => window.clearInterval(id);
  }, []);

  const findings = [
    { label: "HSTS", ok: true },
    { label: ".env", ok: false },
    { label: "CSP", ok: progress > 50 },
  ];

  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between text-slate-400">
        <span className="flex items-center gap-1">
          <Wifi className="h-3 w-3" />
          {t.projects.demo.scanning}
        </span>
        <span>{progress}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full bg-gradient-to-r from-blue-600 to-sky-600 transition-all" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-[8px] uppercase tracking-widest text-slate-500">{t.projects.demo.findings}</p>
      <div className="space-y-1">
        {findings.slice(0, compact ? 2 : 3).map((item) => (
          <div key={item.label} className="flex items-center justify-between rounded bg-white/5 px-2 py-1">
            <span className="text-slate-300">{item.label}</span>
            <span className={item.ok ? "text-emerald-300" : "text-amber-300"}>{item.ok ? "OK" : "!"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
