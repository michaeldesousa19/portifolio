import { Wifi } from "lucide-react";
import { useMemo, useState } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { cn } from "../../lib/cn";
import { DemoShell, hashString } from "./shared";

type Tab = "overview" | "headers" | "ssl" | "paths" | "stack";
type Severity = "critical" | "warning" | "info" | "ok";

interface Finding {
  id: string;
  tab: Exclude<Tab, "overview">;
  label: string;
  detail: string;
  severity: Severity;
}

interface Target {
  host: string;
  score: number;
  stack: string;
  findings: Finding[];
}

const TARGETS: Target[] = [
  {
    host: "loja-segura.demo",
    score: 18,
    stack: "Nginx · Next.js 14 · Cloudflare",
    findings: [
      { id: "s1", tab: "headers", label: "HSTS", detail: "max-age=31536000; includeSubDomains", severity: "ok" },
      { id: "s2", tab: "headers", label: "CSP", detail: "default-src 'self'; script-src 'self'", severity: "ok" },
      { id: "s3", tab: "headers", label: "Permissions-Policy", detail: "header ausente", severity: "warning" },
      { id: "s4", tab: "ssl", label: "TLS 1.3", detail: "Let's Encrypt, expira em 78 dias", severity: "ok" },
      { id: "s5", tab: "paths", label: "/.env", detail: "404 — não exposto", severity: "ok" },
      { id: "s6", tab: "stack", label: "Next.js 14.2", detail: "sem CVE crítica conhecida", severity: "info" },
    ],
  },
  {
    host: "portal-legado.demo",
    score: 76,
    stack: "Apache 2.2 · PHP 5.6 · jQuery 1.8",
    findings: [
      { id: "l1", tab: "headers", label: "HSTS", detail: "ausente", severity: "critical" },
      { id: "l2", tab: "headers", label: "X-Frame-Options", detail: "ausente — clickjacking", severity: "warning" },
      { id: "l3", tab: "ssl", label: "TLS 1.0", detail: "protocolo obsoleto ainda ativo", severity: "critical" },
      { id: "l4", tab: "paths", label: "/.env", detail: "200 — APP_KEY exposta", severity: "critical" },
      { id: "l5", tab: "paths", label: "/phpinfo.php", detail: "endpoint de debug aberto", severity: "warning" },
      { id: "l6", tab: "stack", label: "PHP 5.6", detail: "EOL desde 2018", severity: "critical" },
    ],
  },
  {
    host: "api-fintech.demo",
    score: 41,
    stack: "Caddy · Node 18 · Express",
    findings: [
      { id: "a1", tab: "headers", label: "CORS", detail: "Access-Control-Allow-Origin: *", severity: "warning" },
      { id: "a2", tab: "headers", label: "CSP", detail: "não aplicável (API JSON)", severity: "info" },
      { id: "a3", tab: "ssl", label: "TLS 1.2", detail: "certificado válido, 214 dias", severity: "ok" },
      { id: "a4", tab: "paths", label: "/graphql", detail: "introspection ligada", severity: "warning" },
      { id: "a5", tab: "paths", label: "/admin", detail: "401 — protegido", severity: "ok" },
      { id: "a6", tab: "stack", label: "Express 4.18", detail: "helmet não detectado", severity: "info" },
    ],
  },
];

function customTarget(url: string): Target {
  const host = url.replace(/^https?:\/\//, "").split("/")[0] || url;
  const seed = hashString(host);
  const score = 22 + (seed % 58);
  const risky = score > 55;
  return {
    host,
    score,
    stack: risky ? "Apache · PHP 7.2" : "Nginx · Node 20",
    findings: [
      {
        id: "c1",
        tab: "headers",
        label: "HSTS",
        detail: risky ? "ausente" : "max-age=15552000",
        severity: risky ? "critical" : "ok",
      },
      {
        id: "c2",
        tab: "ssl",
        label: risky ? "TLS 1.1" : "TLS 1.3",
        detail: risky ? "cipher suite fraca" : "certificado válido",
        severity: risky ? "warning" : "ok",
      },
      {
        id: "c3",
        tab: "paths",
        label: "/.git/config",
        detail: seed % 2 === 0 ? "404" : "200 — repositório exposto",
        severity: seed % 2 === 0 ? "ok" : "critical",
      },
      {
        id: "c4",
        tab: "stack",
        label: risky ? "PHP 7.2" : "Node 20",
        detail: "fingerprint por headers",
        severity: "info",
      },
    ],
  };
}

export function ScannerDemo() {
  const { t } = useLanguage();
  const d = t.projects.demo;
  const [url, setUrl] = useState("https://loja-segura.demo");
  const [tab, setTab] = useState<Tab>("overview");
  const [progress, setProgress] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [report, setReport] = useState<Target | null>(null);
  const [copied, setCopied] = useState(false);

  const run = (targetUrl = url) => {
    setScanning(true);
    setProgress(6);
    setReport(null);
    setTab("overview");
    const host = targetUrl.replace(/^https?:\/\//, "").split("/")[0];
    const preset = TARGETS.find((item) => item.host === host) ?? customTarget(targetUrl);
    let value = 6;
    const id = window.setInterval(() => {
      value += 11;
      setProgress(Math.min(100, value));
      if (value >= 100) {
        window.clearInterval(id);
        setScanning(false);
        setReport(preset);
      }
    }, 160);
  };

  const visible = useMemo(() => {
    if (!report) return [];
    if (tab === "overview") return report.findings;
    return report.findings.filter((item) => item.tab === tab);
  }, [report, tab]);

  const counts = useMemo(() => {
    const list = report?.findings ?? [];
    return {
      critical: list.filter((item) => item.severity === "critical").length,
      warning: list.filter((item) => item.severity === "warning").length,
      ok: list.filter((item) => item.severity === "ok").length,
    };
  }, [report]);

  const copy = async () => {
    if (!report) return;
    const payload = JSON.stringify({ host: report.host, score: report.score, stack: report.stack, findings: report.findings }, null, 2);
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  const tabs: Tab[] = ["overview", "headers", "ssl", "paths", "stack"];
  const tabLabel: Record<Tab, string> = {
    overview: d.overview,
    headers: d.headers,
    ssl: d.ssl,
    paths: d.paths,
    stack: d.stack,
  };

  return (
    <DemoShell
      title="Vulnerability Checker"
      extra={
        scanning ? (
          <span className="flex items-center gap-1 text-blue-300">
            <Wifi className="h-3 w-3" />
            {progress}%
          </span>
        ) : null
      }
    >
      <div className="mb-3 flex flex-wrap gap-1.5">
        {TARGETS.map((target) => (
          <button
            key={target.host}
            type="button"
            onClick={() => {
              setUrl(`https://${target.host}`);
              setReport(null);
            }}
            className={cn(
              "rounded-full border px-2.5 py-1 text-[11px]",
              url.includes(target.host) ? "border-blue-400/50 bg-blue-500/15 text-blue-100" : "border-white/10 text-slate-400 hover:text-white",
            )}
          >
            {target.host}
          </button>
        ))}
      </div>

      <div className="mb-3 flex gap-2">
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") run();
          }}
          placeholder={d.targetPlaceholder}
          className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/35 px-3 py-2 text-sm text-white outline-none focus:border-blue-400/50"
        />
        <button
          type="button"
          onClick={() => run()}
          disabled={scanning || url.trim().length < 4}
          className="rounded-lg bg-gradient-to-r from-blue-600 to-sky-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
        >
          {scanning ? d.scanning : d.scan}
        </button>
      </div>

      <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full bg-gradient-to-r from-blue-600 to-sky-500 transition-all" style={{ width: `${scanning || report ? progress : 0}%` }} />
      </div>

      {report ? (
        <div className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.16em] text-slate-500">{d.score}</p>
              <p className="text-3xl font-bold text-white">{report.score}</p>
              <p className="text-[11px] text-slate-400">{report.stack}</p>
            </div>
            <div className="flex gap-2 text-[11px]">
              <Pill tone="rose" label={`${counts.critical} ${d.critical}`} />
              <Pill tone="amber" label={`${counts.warning} ${d.warning}`} />
              <Pill tone="emerald" label={`${counts.ok} ${d.ok}`} />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tabs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-[11px] uppercase tracking-wider",
                  tab === item ? "bg-blue-600 text-white" : "bg-white/5 text-slate-400 hover:text-white",
                )}
              >
                {tabLabel[item]}
              </button>
            ))}
          </div>

          <ul className="space-y-1.5">
            {visible.length === 0 ? (
              <li className="text-[12px] text-slate-500">{d.noFindings}</li>
            ) : (
              visible.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.04] px-3 py-2">
                  <div className="min-w-0">
                    <p className="text-[12px] text-slate-100">{item.label}</p>
                    <p className="truncate text-[11px] text-slate-500">{item.detail}</p>
                  </div>
                  <SeverityChip severity={item.severity} labels={d} />
                </li>
              ))
            )}
          </ul>

          <button type="button" onClick={copy} className="text-[11px] text-blue-300 hover:text-white">
            {copied ? d.copied : d.copyReport}
          </button>
        </div>
      ) : (
        <p className="py-6 text-center text-sm text-slate-500">{scanning ? `${d.scanningTarget}…` : d.targetPlaceholder}</p>
      )}
    </DemoShell>
  );
}

function Pill({ tone, label }: { tone: "rose" | "amber" | "emerald"; label: string }) {
  const map = {
    rose: "bg-rose-500/15 text-rose-300",
    amber: "bg-amber-500/15 text-amber-300",
    emerald: "bg-emerald-500/15 text-emerald-300",
  };
  return <span className={cn("rounded-full px-2 py-0.5", map[tone])}>{label}</span>;
}

function SeverityChip({
  severity,
  labels,
}: {
  severity: Severity;
  labels: { critical: string; warning: string; info: string; ok: string };
}) {
  const map: Record<Severity, string> = {
    critical: "text-rose-300",
    warning: "text-amber-300",
    info: "text-sky-300",
    ok: "text-emerald-300",
  };
  const text: Record<Severity, string> = {
    critical: labels.critical,
    warning: labels.warning,
    info: labels.info,
    ok: labels.ok,
  };
  return <span className={cn("shrink-0 text-[10px] uppercase tracking-wider", map[severity])}>{text[severity]}</span>;
}
