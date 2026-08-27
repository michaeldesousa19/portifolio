import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { localeLabels, localeNames, locales, type Locale } from "../i18n";
import { useLanguage } from "../i18n/LanguageProvider";
import { cn } from "../lib/cn";

function Flag({ locale, className = "h-4 w-6" }: { locale: Locale; className?: string }) {
  if (locale === "pt") {
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden>
        <rect width="28" height="20" rx="3" fill="#009B3A" />
        <polygon points="14,2.4 25.4,10 14,17.6 2.6,10" fill="#FEDD00" />
        <circle cx="14" cy="10" r="4.1" fill="#002776" />
        <path d="M10.6 10.6c1.4-1.2 3.6-1.4 5.4-.5" fill="none" stroke="#fff" strokeWidth="0.7" />
      </svg>
    );
  }

  if (locale === "es") {
    return (
      <svg viewBox="0 0 28 20" className={className} aria-hidden>
        <rect width="28" height="20" rx="3" fill="#AA151B" />
        <rect y="5.2" width="28" height="9.6" fill="#F1BF00" />
        <rect x="5" y="7.4" width="3.2" height="5.2" rx="0.3" fill="#AA151B" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 28 20" className={className} aria-hidden>
      <rect width="28" height="20" rx="3" fill="#fff" />
      {Array.from({ length: 13 }).map((_, index) => (
        <rect key={index} y={index * (20 / 13)} width="28" height={20 / 13} fill={index % 2 === 0 ? "#B22234" : "#fff"} />
      ))}
      <rect width="12.2" height="10.8" fill="#3C3B6E" />
    </svg>
  );
}

export function LanguageSwitch() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const select = (next: Locale) => {
    setLocale(next);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="glass flex items-center gap-2 rounded-full px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-400/40"
        aria-label={t.nav.language}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
          <Flag locale={locale} />
        </span>
        <span>{localeLabels[locale]}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 text-slate-400 transition-transform", open && "rotate-180")} />
      </button>

      {open ? (
        <ul
          id={menuId}
          role="listbox"
          aria-label={t.nav.language}
          className="glass absolute right-0 z-[70] mt-2 min-w-[11.5rem] overflow-hidden rounded-2xl p-1 shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
        >
          {locales.map((item) => {
            const active = item === locale;
            return (
              <li key={item} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => select(item)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm transition",
                    active ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <span className="overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgba(255,255,255,0.12)]">
                    <Flag locale={item} className="h-[14px] w-5" />
                  </span>
                  <span className="flex-1">{localeNames[item]}</span>
                  {active ? <Check className="h-3.5 w-3.5 text-blue-300" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
