import { useMemo, useState } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { cn } from "../../lib/cn";
import { DemoShell, RiskBadge, clamp, hashString } from "./shared";

type Kind = "pix" | "boleto" | "pdf" | "email";

interface Factor {
  label: string;
  delta: number;
}

interface Verdict {
  score: number;
  kind: Kind;
  origin: string;
  key: string;
  bank: string;
  factors: Factor[];
}

const SAMPLES: Record<string, { kind: Kind; text: string; origin: string; key: string; bank: string; score: number; factors: Factor[] }> = {
  pixOk: {
    kind: "pix",
    text: "00020126580014BR.GOV.BCB.PIX0136marina.costa@aurora.com5204000053039865802BR5920Loja Aurora Ltda6009SAO PAULO",
    origin: "Loja Aurora",
    key: "marina.costa@aurora.com",
    bank: "Nu Pagamentos",
    score: 14,
    factors: [
      { label: "Formato PIX válido", delta: -8 },
      { label: "Conta com 4 anos", delta: -10 },
      { label: "CNPJ conhecido", delta: -6 },
    ],
  },
  pixBad: {
    kind: "pix",
    text: "00020126580014BR.GOV.BCB.PIX0114+55119887722115204000053039865802BR5913Joao Silva6009SAO PAULO62070503***6304ABCD",
    origin: "checkout-ofertas.top",
    key: "+55 11 98877-2211",
    bank: "Conta digital nova",
    score: 81,
    factors: [
      { label: "Chave criada há 2 dias", delta: 28 },
      { label: "Beneficiário ≠ titular", delta: 22 },
      { label: "Valor 4.997 atípico", delta: 18 },
      { label: "Formato PIX válido", delta: -4 },
    ],
  },
  boleto: {
    kind: "boleto",
    text: "23793.38128 60007.827136 95014.326024 1 96870000029700",
    origin: "Cobra Fácil Ltda",
    key: "23793.38128",
    bank: "Bradesco",
    score: 67,
    factors: [
      { label: "CNPJ do cedente diverge", delta: 24 },
      { label: "Vencimento já passou", delta: 16 },
      { label: "Cedente novo no cadastro", delta: 14 },
      { label: "Dígito verificador ok", delta: -6 },
    ],
  },
  email: {
    kind: "email",
    text: "URGENTE: sua fatura vence hoje. Acesse http://bit.ly/pagar-agora e informe a senha do banco para liberar o boleto.",
    origin: "financeiro@nubank-pagamentos.xyz",
    key: "bit.ly/pagar-agora",
    bank: "domínio spoofado",
    score: 92,
    factors: [
      { label: "Linguagem de urgência", delta: 20 },
      { label: "Encurtador de URL", delta: 24 },
      { label: "Pede senha do banco", delta: 30 },
      { label: "Domínio recém-registrado", delta: 18 },
    ],
  },
};

function analyzeCustom(text: string): Verdict {
  const raw = text.trim();
  const lower = raw.toLowerCase();
  const digits = raw.replace(/\D/g, "");
  let score = 26;
  const factors: Factor[] = [];
  let kind: Kind = "pdf";
  let origin = "documento colado";
  let key = raw.slice(0, 22) || "—";
  let bank = "não identificado";

  if (/000201|br.gov.bcb.pix/.test(lower)) {
    kind = "pix";
    score -= 6;
    factors.push({ label: "Formato PIX válido", delta: -6 });
    origin = "Pix Copia e Cola";
    bank = "SPI / BACEN";
  }
  if (digits.length >= 44) {
    kind = "boleto";
    score += 10;
    factors.push({ label: "Linha digitável detectada", delta: 10 });
    origin = "Boleto";
    bank = "compensação";
  }
  if (/urgente|senha|bit\.ly|clique aqui|vence hoje/.test(lower)) {
    kind = "email";
    score += 34;
    factors.push({ label: "Sinais de phishing", delta: 34 });
    origin = "e-mail / mensagem";
  }
  if (raw.length < 18) {
    score += 12;
    factors.push({ label: "Documento incompleto", delta: 12 });
  }
  if (/loja|ltda|pagamento oficial/.test(lower)) {
    score -= 8;
    factors.push({ label: "Marca conhecida no texto", delta: -8 });
  }
  const noise = (hashString(raw) % 11) - 5;
  score = clamp(score + noise, 6, 97);
  if (factors.length === 0) factors.push({ label: "Poucos sinais extraídos", delta: 8 });

  return { score, kind, origin, key, bank, factors };
}

export function FraudDemo() {
  const { t } = useLanguage();
  const d = t.projects.demo;
  const [kind, setKind] = useState<Kind>("pix");
  const [text, setText] = useState(SAMPLES.pixBad.text);
  const [busy, setBusy] = useState(false);
  const [verdict, setVerdict] = useState<Verdict | null>(null);

  const sampleButtons = [
    { id: "pixOk", label: d.samplePixOk },
    { id: "pixBad", label: d.samplePixBad },
    { id: "boleto", label: d.sampleBoleto },
    { id: "email", label: d.sampleEmail },
  ] as const;

  const loadSample = (id: keyof typeof SAMPLES) => {
    const sample = SAMPLES[id];
    setKind(sample.kind);
    setText(sample.text);
    setVerdict(null);
  };

  const run = () => {
    setBusy(true);
    setVerdict(null);
    window.setTimeout(() => {
      const preset = Object.values(SAMPLES).find((sample) => sample.text === text.trim());
      const next = preset
        ? {
            score: preset.score,
            kind: preset.kind,
            origin: preset.origin,
            key: preset.key,
            bank: preset.bank,
            factors: preset.factors,
          }
        : analyzeCustom(text);
      setKind(next.kind);
      setVerdict(next);
      setBusy(false);
    }, 1100);
  };

  const level = !verdict ? "low" : verdict.score > 70 ? "high" : verdict.score > 40 ? "mid" : "low";
  const levelLabel = level === "high" ? d.high : level === "mid" ? d.mid : d.low;

  const tabs: Kind[] = ["pix", "boleto", "pdf", "email"];
  const tabLabel: Record<Kind, string> = { pix: d.pix, boleto: d.boleto, pdf: d.pdf, email: d.email };

  const ring = useMemo(() => {
    const score = verdict?.score ?? 0;
    const offset = 126 - (126 * score) / 100;
    return offset;
  }, [verdict]);

  return (
    <DemoShell title="FraudLocalizer" desktop badge={<span>{d.interactive}</span>}>
      <div className="grid gap-3 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setKind(tab);
                  setVerdict(null);
                  const match = Object.values(SAMPLES).find((sample) => sample.kind === tab);
                  if (match) setText(match.text);
                }}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-[11px] uppercase tracking-wider",
                  kind === tab ? "bg-blue-600 text-white" : "bg-white/5 text-slate-400 hover:text-white",
                )}
              >
                {tabLabel[tab]}
              </button>
            ))}
          </div>

          <div>
            <p className="mb-1.5 text-[10px] uppercase tracking-[0.16em] text-slate-500">{d.samples}</p>
            <div className="flex flex-wrap gap-1.5">
              {sampleButtons.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => loadSample(sample.id)}
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 hover:border-blue-400/40 hover:text-white"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={text}
            onChange={(event) => {
              setText(event.target.value);
              setVerdict(null);
            }}
            rows={5}
            placeholder={d.pastePlaceholder}
            className="w-full resize-none rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-xs leading-relaxed text-slate-200 outline-none focus:border-blue-400/50"
          />

          <button
            type="button"
            onClick={run}
            disabled={busy || text.trim().length < 4}
            className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-sky-600 px-3 py-2.5 text-sm font-medium text-white disabled:opacity-50"
          >
            {busy ? d.analyzing : d.analyze}
          </button>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/25 p-3">
          {busy ? (
            <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2 text-sm text-slate-400">
              <div className="h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3 animate-pulse bg-blue-500" />
              </div>
              {d.analyzing}
            </div>
          ) : verdict ? (
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="relative h-[88px] w-[88px] demo-score-pop">
                  <svg viewBox="0 0 48 48" className="-rotate-90">
                    <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke={level === "high" ? "#fb7185" : level === "mid" ? "#fbbf24" : "#34d399"}
                      strokeWidth="4"
                      strokeDasharray="126"
                      strokeDashoffset={ring}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-bold text-white">{verdict.score}</span>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">{d.score}</p>
                  <RiskBadge level={level} label={`${d.risk} ${levelLabel}`} />
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-[10px] uppercase tracking-[0.16em] text-slate-500">{d.factors}</p>
                <ul className="space-y-1">
                  {verdict.factors.map((factor) => (
                    <li key={factor.label} className="flex items-center justify-between text-[11px] text-slate-300">
                      <span>{factor.label}</span>
                      <span className={factor.delta >= 0 ? "text-rose-300" : "text-emerald-300"}>
                        {factor.delta >= 0 ? `+${factor.delta}` : factor.delta}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="mb-2 text-[10px] uppercase tracking-[0.16em] text-slate-500">{d.graph}</p>
                <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                  <Node label={d.origin} value={verdict.origin} />
                  <span className="text-slate-600">→</span>
                  <Node label={d.key} value={verdict.key} />
                  <span className="text-slate-600">→</span>
                  <Node label={d.bank} value={verdict.bank} />
                </div>
              </div>
            </div>
          ) : (
            <div className="flex h-full min-h-[240px] items-center justify-center px-4 text-center text-sm text-slate-500">
              {d.pastePlaceholder}
            </div>
          )}
        </div>
      </div>
    </DemoShell>
  );
}

function Node({ label, value }: { label: string; value: string }) {
  return (
    <div className="max-w-[140px] rounded-lg border border-blue-500/20 bg-blue-500/10 px-2 py-1">
      <p className="text-[8px] uppercase tracking-wider text-blue-300">{label}</p>
      <p className="truncate text-slate-100">{value}</p>
    </div>
  );
}
