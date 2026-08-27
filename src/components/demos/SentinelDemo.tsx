import { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../../i18n/LanguageProvider";
import { cn } from "../../lib/cn";
import { DemoShell, formatClock } from "./shared";

type CamId = "entrada" | "hall" | "garagem" | "fundos";

interface Person {
  id: string;
  name: string;
  known: boolean;
  lastCam: CamId;
  confidence: number;
}

interface EventItem {
  id: number;
  time: string;
  cam: CamId;
  person: string;
  known: boolean;
  confidence: number;
}

const CAMS: CamId[] = ["entrada", "hall", "garagem", "fundos"];

const STARTER: Person[] = [
  { id: "marina", name: "Marina Costa", known: true, lastCam: "entrada", confidence: 98 },
  { id: "rafael", name: "Rafael Lima", known: true, lastCam: "garagem", confidence: 94 },
];

const EXTRA_NAMES = ["Ana Souza", "Diego Alves", "Lia Prado", "Caio Nunes"];

function faceForTick(tick: number, cam: CamId, people: Person[]): Person | null {
  const known = people.filter((p) => p.known);
  if (cam === "entrada") return known[0] ?? null;
  if (cam === "garagem") return tick % 2 === 0 ? (known[1] ?? known[0] ?? null) : null;
  if (cam === "hall") {
    if (tick % 3 === 1) {
      const extra = people.find((person) => !STARTER.some((starter) => starter.id === person.id));
      return extra ?? { id: "unk", name: "???", known: false, lastCam: cam, confidence: 61 };
    }
    return null;
  }
  if (tick % 4 === 2) return known[tick % known.length] ?? null;
  return null;
}

export function SentinelDemo() {
  const { t } = useLanguage();
  const d = t.projects.demo;
  const [tick, setTick] = useState(0);
  const [clock, setClock] = useState(formatClock);
  const [selected, setSelected] = useState<CamId>("entrada");
  const [people, setPeople] = useState<Person[]>(STARTER);
  const [events, setEvents] = useState<EventItem[]>([
    { id: 1, time: "12:03:11", cam: "entrada", person: "Marina Costa", known: true, confidence: 98 },
    { id: 2, time: "12:01:44", cam: "garagem", person: "Rafael Lima", known: true, confidence: 94 },
    { id: 3, time: "11:58:02", cam: "hall", person: "???", known: false, confidence: 63 },
  ]);
  const [flash, setFlash] = useState("");
  const peopleRef = useRef(people);
  peopleRef.current = people;

  useEffect(() => {
    const clockId = window.setInterval(() => setClock(formatClock()), 1000);
    const tickId = window.setInterval(() => setTick((value) => value + 1), 1700);
    return () => {
      window.clearInterval(clockId);
      window.clearInterval(tickId);
    };
  }, []);

  useEffect(() => {
    if (tick === 0) return;
    const cam = CAMS[tick % CAMS.length];
    const face = faceForTick(tick, cam, peopleRef.current);
    if (!face) return;
    setEvents((current) => {
      const next: EventItem = {
        id: Date.now(),
        time: formatClock(),
        cam,
        person: face.known ? face.name : "???",
        known: face.known,
        confidence: face.confidence,
      };
      return [next, ...current].slice(0, 8);
    });
  }, [tick]);

  const feeds = useMemo(
    () => CAMS.map((cam) => ({ cam, face: faceForTick(tick, cam, people) })),
    [tick, people],
  );

  const selectedFeed = feeds.find((item) => item.cam === selected) ?? feeds[0];
  const unknownOnSelected = selectedFeed.face && !selectedFeed.face.known;

  const registerFace = () => {
    const nextName = EXTRA_NAMES[people.length - STARTER.length] ?? `Pessoa ${people.length + 1}`;
    const newPerson: Person = {
      id: `p-${people.length}`,
      name: nextName,
      known: true,
      lastCam: selected,
      confidence: 91,
    };
    setPeople((current) => [...current, newPerson]);
    setEvents((current) => [
      {
        id: Date.now(),
        time: formatClock(),
        cam: selected,
        person: nextName,
        known: true,
        confidence: 91,
      },
      ...current,
    ]);
    setFlash(d.registered);
    window.setTimeout(() => setFlash(""), 1600);
  };

  return (
    <DemoShell
      title="Sentinel Vision"
      extra={<span className="hidden sm:inline text-slate-500">{clock}</span>}
      badge={
        <span className="flex items-center gap-1 text-emerald-400">
          <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          {d.live}
        </span>
      }
    >
      <div className="mb-3 grid grid-cols-3 gap-2 text-[11px]">
        <Stat label={d.cameras} value={`4 ${d.online}`} />
        <Stat label={d.events} value={`${events.length} ${d.today}`} />
        <Stat label={d.people} value={String(people.filter((p) => p.known).length)} />
      </div>

      <div className="grid gap-3 lg:grid-cols-[1.35fr_0.85fr]">
        <div className="space-y-2">
          <CameraPane cam={selectedFeed.cam} face={selectedFeed.face} large demo={d} />
          <div className="grid grid-cols-4 gap-1.5">
            {feeds.map((feed) => (
              <button
                key={feed.cam}
                type="button"
                onClick={() => setSelected(feed.cam)}
                className={cn(
                  "overflow-hidden rounded-lg border text-left transition",
                  selected === feed.cam ? "border-blue-400/70" : "border-white/10 hover:border-white/25",
                )}
              >
                <CameraPane cam={feed.cam} face={feed.face} demo={d} />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-slate-500">{d.events}</p>
            <ul className="space-y-1.5">
              {events.slice(0, 5).map((event) => (
                <li key={event.id} className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="truncate text-slate-300">
                    <span className="text-slate-500">{event.time}</span> · {event.cam} · {event.person}
                  </span>
                  <span className={event.known ? "text-blue-300" : "text-amber-300"}>
                    {event.known ? `${event.confidence}%` : d.unknown}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="mb-2 text-[10px] uppercase tracking-[0.18em] text-slate-500">{d.people}</p>
            <ul className="space-y-1.5">
              {people.filter((p) => p.known).map((person) => (
                <li key={person.id} className="flex items-center justify-between text-[11px] text-slate-300">
                  <span>{person.name}</span>
                  <span className="text-slate-500">
                    {d.lastSeen} {person.lastCam}
                  </span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={registerFace}
              className="mt-3 w-full rounded-lg bg-gradient-to-r from-blue-600 to-sky-600 px-3 py-2 text-xs font-medium text-white transition hover:from-blue-500 hover:to-sky-500"
            >
              {unknownOnSelected ? d.addUnknown : d.register}
            </button>
            {flash ? <p className="mt-2 text-center text-[11px] text-emerald-300">{flash}</p> : null}
          </div>
        </div>
      </div>
    </DemoShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5">
      <p className="text-[9px] uppercase tracking-wider text-slate-500">{label}</p>
      <p className="font-semibold text-slate-100">{value}</p>
    </div>
  );
}

function CameraPane({
  cam,
  face,
  large,
  demo,
}: {
  cam: CamId;
  face: Person | null;
  large?: boolean;
  demo: { known: string; unknown: string; match: string; noMatch: string };
}) {
  return (
    <div className={cn("relative overflow-hidden bg-[#07101c]", large ? "h-[210px] rounded-xl" : "h-[58px] sm:h-[68px]")}>
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-slate-900 to-cyan-950/40" />
      <div className="demo-scanlines absolute inset-0" />
      <div className="demo-cam-sweep pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-blue-300/15 to-transparent" />
      {face ? (
        <div
          className={cn(
            "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border",
            face.known ? "border-blue-300/80" : "border-amber-300/80",
            large ? "h-20 w-20" : "h-7 w-7",
          )}
        />
      ) : null}
      <div className={cn("absolute inset-x-1 bottom-1 flex justify-between uppercase text-slate-200", large ? "text-[10px]" : "text-[8px]")}>
        <span>{cam}</span>
        <span className={face?.known ? "text-blue-300" : face ? "text-amber-300" : "text-slate-500"}>
          {face ? (face.known ? `${face.name.split(" ")[0]} · ${demo.match}` : demo.unknown) : demo.noMatch}
        </span>
      </div>
    </div>
  );
}
