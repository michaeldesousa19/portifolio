import { Instagram, Mail, Phone } from "lucide-react";
import { site } from "../data/site";
import { useLanguage } from "../i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();
  const instagram = site.socials.find((item) => item.id === "instagram");
  const phone = site.socials.find((item) => item.id === "phone");

  return (
    <footer className="section-shell border-t border-white/10 py-10">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-semibold text-white">{site.name}</p>
          <p className="mt-1 text-sm text-slate-500">{t.footer.line}</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            aria-label={t.contact.socials.email}
            className="rounded-xl border border-white/10 p-2 text-slate-400 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          {phone ? (
            <a
              href={phone.href}
              target="_blank"
              rel="noreferrer"
              aria-label={t.contact.socials.phone}
              className="rounded-xl border border-white/10 p-2 text-slate-400 hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
          ) : null}
          {instagram ? (
            <a
              href={instagram.href}
              target="_blank"
              rel="noreferrer"
              aria-label={t.contact.socials.instagram}
              className="rounded-xl border border-white/10 p-2 text-slate-400 hover:text-white"
            >
              <Instagram className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-slate-600">© 2026 {site.name}</p>
    </footer>
  );
}
