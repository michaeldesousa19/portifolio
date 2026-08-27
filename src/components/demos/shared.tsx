import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export function DemoShell({
  title,
  badge,
  extra,
  children,
  desktop,
}: {
  title: string;
  badge?: ReactNode;
  extra?: ReactNode;
  children: ReactNode;
  desktop?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070d18] shadow-[0_0_40px_rgba(29,78,216,0.14)]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          {desktop ? (
            <span className="flex gap-1" aria-hidden>
              <i className="h-2 w-2 rounded-full bg-blue-400/80" />
              <i className="h-2 w-2 rounded-full bg-amber-300/80" />
              <i className="h-2 w-2 rounded-full bg-emerald-400/70" />
            </span>
          ) : (
            <i className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />
          )}
          <p className="truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-200">{title}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2 text-[10px] uppercase tracking-wider text-slate-400">
          {extra}
          {badge}
        </div>
      </div>
      <div className="p-3 sm:p-4">{children}</div>
    </div>
  );
}

export function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function formatClock(date = new Date()): string {
  return date.toLocaleTimeString("pt-BR", { hour12: false });
}

export function RiskBadge({ level, label }: { level: "low" | "mid" | "high"; label: string }) {
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        level === "high" && "bg-rose-500/15 text-rose-300",
        level === "mid" && "bg-amber-500/15 text-amber-300",
        level === "low" && "bg-emerald-500/15 text-emerald-300",
      )}
    >
      {label}
    </span>
  );
}
