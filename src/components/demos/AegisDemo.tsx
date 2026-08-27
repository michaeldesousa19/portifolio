import { Shield } from "lucide-react";
import { useEffect, useState } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { cn } from "../../lib/cn";
import { DemoShell } from "./shared";

interface Proc {
  name: string;
  cpu: number;
  status: "ok" | "suspect" | "threat";
}

interface Threat {
  id: string;
  name: string;
  rule: string;
  isolated: boolean;
}

const BASE_PROCS: Proc[] = [
  { name: "explorer.exe", cpu: 2.1, status: "ok" },
  { name: "chrome.exe", cpu: 11.4, status: "ok" },
  { name: "aegis-service", cpu: 0.8, status: "ok" },
  { name: "svchost.exe", cpu: 3.2, status: "ok" },
];

const SCAN_HITS: Threat[] = [
  { id: "t1", name: "updater.exe", rule: "heuristic.injector.v3", isolated: false },
  { id: "t2", name: "dropper.tmp", rule: "yara.generic.trojan", isolated: false },
];

export function AegisDemo() {
  const { t } = useLanguage();
  const d = t.projects.demo;
  const [protection, setProtection] = useState(true);
  const [progress, setProgress] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [done, setDone] = useState(false);
  const [threats, setThreats] = useState<Threat[]>([]);
  const [blocked, setBlocked] = useState(17);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setPulse((value) => value + 1), 1800);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!scanning) return;
    if (progress >= 100) {
      setScanning(false);
      setDone(true);
      setThreats(SCAN_HITS.map((item) => ({ ...item })));
      return;
    }
    const id = window.setTimeout(() => setProgress((value) => Math.min(100, value + 8)), 140);
    return () => window.clearTimeout(id);
  }, [progress, scanning]);

  const startScan = () => {
    setScanning(true);
    setDone(false);
    setProgress(4);
    setThreats([]);
  };

  const isolate = (id: string) => {
    setThreats((current) => current.map((item) => (item.id === id ? { ...item, isolated: true } : item)));
    setBlocked((value) => value + 1);
  };

  const restore = (id: string) => {
    setThreats((current) => current.map((item) => (item.id === id ? { ...item, isolated: false } : item)));
  };

  const activeThreats = threats.filter((item) => !item.isolated);
  const quarantined = threats.filter((item) => item.isolated);
  const healthy = protection && activeThreats.length === 0;
  const cpu = (12 + (protection ? 0 : 7) + (pulse % 3) + activeThreats.length * 4).toFixed(0);
  const ram = (34 + (scanning ? 6 : 0) + (pulse % 2)).toFixed(0);
  const io = (6 + (scanning ? 11 : 0) + activeThreats.length * 3).toFixed(0);

  const procs: Proc[] = [
    ...BASE_PROCS,
    ...threats
      .filter((item) => !item.isolated)
      .map((item) => ({
        name: item.name,
        cpu: 9.4,
        status: item.rule.startsWith("yara") ? ("threat" as const) : ("suspect" as const),
      })),
  ];

  return (
    <DemoShell
      title="Aegis Guard"
      desktop
      badge={
        <span className={healthy ? "text-emerald-300" : "text-amber-300"}>
          {healthy ? d.protected : d.attention}
        </span>
      }
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setProtection((value) => !value)}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] uppercase tracking-wider",
            protection ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300" : "border-amber-400/30 bg-amber-400/10 text-amber-300",
          )}
        >
          <Shield className="h-3.5 w-3.5" />
          {protection ? d.protectionOn : d.protectionOff}
        </button>
        <span className="text-[11px] text-slate-400">
          {d.blockedToday}: <span className="font-semibold text-white">{blocked}</span>
        </span>
      </div>

      <div className="mb-3 grid grid-cols-3 gap-2 text-[11px]">
        <Meter label="CPU" value={`${cpu}%`} hot={!protection || scanning} />
        <Meter label="RAM" value={`${ram}%`} hot={scanning} />
        <Meter label="I/O" value={`${io}%`} hot={scanning || activeThreats.length > 0} />
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-slate-500">{d.processes}</p>
          <ul className="space-y-1">
            {procs.map((proc) => (
              <li key={proc.name} className="flex items-center justify-between rounded-lg bg-black/20 px-2 py-1.5 text-[11px]">
                <span className="text-slate-200">{proc.name}</span>
                <span className="flex items-center gap-2">
                  <span className="text-slate-500">{proc.cpu}%</span>
                  <span
                    className={cn(
                      proc.status === "ok" && "text-emerald-400",
                      proc.status === "suspect" && "text-amber-300",
                      proc.status === "threat" && "text-rose-300",
                    )}
                  >
                    ●
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">{d.startScan}</p>
              {done ? (
                <span className="text-[11px] text-slate-300">
                  {activeThreats.length} {d.threatsFound}
                </span>
              ) : null}
            </div>
            <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-blue-600 to-sky-500 transition-all"
                style={{ width: `${scanning || done ? progress : 0}%` }}
              />
            </div>
            <button
              type="button"
              onClick={startScan}
              disabled={scanning}
              className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-sky-600 px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
            >
              {scanning ? `${d.scanning} ${progress}%` : done ? d.scanDone : d.startScan}
            </button>
            {done && activeThreats.length === 0 ? <p className="mt-2 text-center text-[11px] text-emerald-300">{d.clean}</p> : null}
            <ul className="mt-2 space-y-1">
              {activeThreats.map((item) => (
                <li key={item.id} className="flex items-center justify-between rounded-lg bg-rose-500/10 px-2 py-1.5 text-[11px]">
                  <span>
                    <span className="text-rose-200">{item.name}</span>
                    <span className="ml-2 text-slate-500">{item.rule}</span>
                  </span>
                  <button type="button" onClick={() => isolate(item.id)} className="text-amber-200 hover:text-white">
                    {d.isolate}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-slate-500">{d.quarantine}</p>
            {quarantined.length === 0 ? (
              <p className="text-[11px] text-slate-500">{d.emptyQuarantine}</p>
            ) : (
              <ul className="space-y-1">
                {quarantined.map((item) => (
                  <li key={item.id} className="flex items-center justify-between rounded-lg bg-black/20 px-2 py-1.5 text-[11px]">
                    <span className="text-slate-300">{item.name}</span>
                    <button type="button" onClick={() => restore(item.id)} className="text-blue-300 hover:text-white">
                      {d.restore}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </DemoShell>
  );
}

function Meter({ label, value, hot }: { label: string; value: string; hot?: boolean }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5">
      <p className="text-[9px] uppercase tracking-wider text-slate-500">{label}</p>
      <p className={cn("font-semibold", hot ? "text-amber-300" : "text-white")}>{value}</p>
    </div>
  );
}
