import { useMemo, useState } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { cn } from "../../lib/cn";
import { DemoShell, hashString } from "./shared";

const ALWAYS_TAKEN = new Set(["nova", "admin", "root", "user", "test", "aegis", "orbit", "kairo"]);
const SYLLABLES = ["ka", "li", "no", "va", "lu", "pie", "or", "bit", "ry", "xo", "mi", "ra", "ze", "on", "ta", "vu"];

interface Row {
  name: string;
  free: boolean;
}

function isTaken(name: string): boolean {
  const clean = name.replace(/^@/, "").toLowerCase();
  if (!clean) return false;
  if (ALWAYS_TAKEN.has(clean)) return true;
  return hashString(clean) % 3 === 0;
}

function makeName(length: number, letters: boolean, digits: boolean, underscore: boolean): string {
  const alphabet = `${letters ? "abcdefghijklmnopqrstuvwxyz" : ""}${digits ? "0123456789" : ""}${underscore ? "_" : ""}`;
  if (!alphabet) return "nova";
  if (letters && length >= 4) {
    let name = "";
    while (name.length < length) name += SYLLABLES[hashString(name + length + Math.random()) % SYLLABLES.length];
    return name.slice(0, length);
  }
  return Array.from({ length }, (_, index) => alphabet[(hashString(`${Date.now()}${index}${Math.random()}`) + index) % alphabet.length]).join("");
}

export function UsernameDemo() {
  const { t } = useLanguage();
  const d = t.projects.demo;
  const [length, setLength] = useState(5);
  const [letters, setLetters] = useState(true);
  const [digits, setDigits] = useState(true);
  const [underscore, setUnderscore] = useState(true);
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [rows, setRows] = useState<Row[]>([
    { name: "nova", free: false },
    { name: "lupie", free: true },
    { name: "aegis", free: false },
    { name: "kairo", free: true },
    { name: "orbit", free: false },
  ]);

  const generate = () => {
    setBusy(true);
    setProgress(8);
    const batch = Array.from({ length: 8 }, () => {
      const name = makeName(length, letters, digits, underscore);
      return { name, free: !isTaken(name) };
    });
    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      setProgress(Math.min(100, step * 14));
      setRows(batch.slice(0, step));
      if (step >= batch.length) {
        window.clearInterval(id);
        setBusy(false);
        setProgress(100);
      }
    }, 160);
  };

  const check = () => {
    const name = query.replace(/^@/, "").trim().toLowerCase();
    if (!name) return;
    setBusy(true);
    setProgress(30);
    window.setTimeout(() => {
      setRows((current) => {
        const next = { name, free: !isTaken(name) };
        return [next, ...current.filter((row) => row.name !== name)].slice(0, 10);
      });
      setBusy(false);
      setProgress(100);
    }, 380);
  };

  const available = useMemo(() => rows.filter((row) => row.free), [rows]);
  const taken = useMemo(() => rows.filter((row) => !row.free), [rows]);

  return (
    <DemoShell
      title="Username Taken"
      badge={
        <span className="flex items-center gap-1 text-emerald-400">
          <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          {d.live}
        </span>
      }
    >
      <div className="grid gap-3 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-3 rounded-xl border border-blue-500/15 bg-[#0d1826]/80 p-3">
          <label className="block text-[11px] text-slate-400">
            {d.length}: <span className="font-semibold text-white">{length}</span>
            <input
              type="range"
              min={3}
              max={8}
              value={length}
              onChange={(event) => setLength(Number(event.target.value))}
              className="mt-1 w-full accent-blue-500"
            />
          </label>

          <div className="flex flex-wrap gap-1.5">
            <Toggle on={letters} onClick={() => setLetters((value) => !value)} label={d.letters} />
            <Toggle on={digits} onClick={() => setDigits((value) => !value)} label={d.digits} />
            <Toggle on={underscore} onClick={() => setUnderscore((value) => !value)} label={d.underscore} />
          </div>

          <p className="text-[11px] text-slate-500">{d.generateHint}</p>
          <button
            type="button"
            onClick={generate}
            disabled={busy || (!letters && !digits && !underscore)}
            className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-sky-700 py-2 text-sm font-semibold text-white disabled:opacity-50"
          >
            {d.generate}
          </button>

          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full bg-blue-500 transition-all" style={{ width: `${progress}%` }} />
          </div>

          <p className="text-[11px] text-slate-500">{d.checkHint}</p>
          <div className="flex gap-2">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") check();
              }}
              placeholder={d.usernamePlaceholder}
              className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-blue-400/50"
            />
            <button
              type="button"
              onClick={check}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-200 hover:bg-white/5"
            >
              {d.check}
            </button>
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <Column title={d.available} rows={available} free />
          <Column title={d.taken} rows={taken} free={false} />
        </div>
      </div>
    </DemoShell>
  );
}

function Toggle({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-md px-2 py-1 text-[11px] uppercase tracking-wider",
        on ? "bg-blue-500/25 text-blue-100" : "bg-white/5 text-slate-500",
      )}
    >
      {label}
    </button>
  );
}

function Column({ title, rows, free }: { title: string; rows: Row[]; free: boolean }) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/25 p-2.5">
      <p className={cn("mb-2 text-[10px] uppercase tracking-[0.16em]", free ? "text-emerald-300" : "text-slate-500")}>
        {title} · {rows.length}
      </p>
      <ul className="space-y-1">
        {rows.map((row) => (
          <li
            key={row.name}
            className={cn("flex items-center justify-between rounded-md px-2 py-1 text-[12px]", free ? "bg-emerald-400/10" : "bg-white/5")}
          >
            <span className="text-slate-200">@{row.name}</span>
            <span className={free ? "text-emerald-300" : "text-slate-500"}>{title}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
