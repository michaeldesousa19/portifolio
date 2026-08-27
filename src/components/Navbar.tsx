import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, site } from "../data/site";
import { useActiveSection } from "../hooks/useActiveSection";
import { useLanguage } from "../i18n/LanguageProvider";
import { cn } from "../lib/cn";
import { LanguageSwitch } from "./LanguageSwitch";

export function Navbar() {
  const active = useActiveSection();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        open
          ? "border-white/5 bg-[#030712]"
          : scrolled
            ? "border-white/10 bg-[#030712]/50 backdrop-blur-xl"
            : "border-transparent bg-transparent",
      )}
    >
      <nav className="section-shell flex h-16 items-center justify-between" aria-label={t.nav.primary}>
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            goTo("home");
          }}
          className="text-lg font-bold tracking-tight"
        >
          <span className="gradient-text drop-shadow-[0_0_18px_rgba(37,99,235,0.4)]">{site.name}</span>
        </a>

        <div className="flex items-center gap-3">
          <ul className="hidden items-center gap-6 lg:gap-8 md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(item.id);
                    }}
                    className="group relative py-2 text-sm font-medium"
                  >
                    <span
                      className={cn(
                        "transition-colors duration-300",
                        isActive ? "gradient-text font-semibold" : "text-[#bfdbfe] group-hover:text-white",
                      )}
                    >
                      {t.nav[item.id]}
                    </span>
                    <span
                      className={cn(
                        "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left bg-gradient-to-r from-blue-600 to-sky-600 transition-transform duration-300",
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <LanguageSwitch />

          <button
            type="button"
            className="rounded-lg p-2 text-[#bfdbfe] md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-nav"
        className={cn(
          "overflow-hidden border-t border-white/5 bg-[#030712] transition-all duration-300 md:hidden",
          open ? "max-h-screen opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <ul className="section-shell space-y-2 py-6">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  "block rounded-xl px-4 py-3 text-lg",
                  active === item.id ? "gradient-text font-semibold" : "text-[#bfdbfe]",
                )}
                onClick={(event) => {
                  event.preventDefault();
                  goTo(item.id);
                }}
              >
                {t.nav[item.id]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
