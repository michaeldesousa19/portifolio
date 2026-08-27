import { Instagram, LoaderCircle, Mail, MessageSquare, Phone, Send, User } from "lucide-react";
import { type FormEvent, useMemo, useState } from "react";
import { site } from "../data/site";
import { useLanguage } from "../i18n/LanguageProvider";
import { submitContact } from "../lib/contact";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const iconMap = {
  email: Mail,
  phone: Phone,
  instagram: Instagram,
};

type FormState = "idle" | "loading" | "success" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [touched, setTouched] = useState(false);

  const errors = useMemo(() => {
    const next = { name: "", email: "", message: "" };
    if (!name.trim()) next.name = t.contact.nameError;
    if (!emailPattern.test(email)) next.email = t.contact.emailError;
    if (message.trim().length < 12) next.message = t.contact.messageError;
    return next;
  }, [email, message, name, t]);

  const isValid = !errors.name && !errors.email && !errors.message;

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (!isValid || state === "loading") return;

    setState("loading");
    try {
      await submitContact({ name: name.trim(), email: email.trim(), message: message.trim() });
      setState("success");
      setName("");
      setEmail("");
      setMessage("");
      setTouched(false);
    } catch {
      setState("error");
    }
  };

  return (
    <section id="contact" className="section-shell py-24 md:py-32">
      <SectionHeading title={t.contact.title} subtitle={t.contact.subtitle} />

      <div className="grid gap-8 lg:grid-cols-[42%_1fr]">
        <Reveal>
          <div className="glass h-full rounded-3xl p-6 md:p-8">
            <h3 className="text-2xl font-bold text-white">{t.contact.heading}</h3>
            <p className="mt-2 text-sm text-slate-400">{t.contact.hint}</p>
            <ul className="mt-8 space-y-4">
              {site.socials.map((item) => {
                const Icon = iconMap[item.id as keyof typeof iconMap] ?? Mail;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target={item.id === "email" ? undefined : "_blank"}
                      rel="noreferrer"
                      className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-white/5 px-4 py-3 transition hover:border-blue-400/30"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/40">
                        <Icon className="h-5 w-5 text-blue-300" />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-wider text-slate-500">
                          {t.contact.socials[item.id]}
                        </span>
                        <span className="text-sm text-slate-200 group-hover:text-white">{item.handle}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form className="glass rounded-3xl p-6 md:p-8" onSubmit={onSubmit} noValidate>
            <Field
              id="name"
              label={t.contact.name}
              icon={User}
              value={name}
              onChange={setName}
              error={touched ? errors.name : ""}
              autoComplete="name"
            />
            <Field
              id="email"
              label={t.contact.email}
              icon={Mail}
              type="email"
              value={email}
              onChange={setEmail}
              error={touched ? errors.email : ""}
              autoComplete="email"
            />
            <Field
              id="message"
              label={t.contact.message}
              icon={MessageSquare}
              value={message}
              onChange={setMessage}
              error={touched ? errors.message : ""}
              multiline
            />

            <button
              type="submit"
              disabled={state === "loading"}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-600 py-4 text-sm font-semibold text-white transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {state === "loading" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {state === "loading" ? t.contact.sending : t.contact.send}
            </button>

            {state === "success" ? (
              <p className="mt-4 text-sm text-emerald-300" role="status">
                {t.contact.success}
              </p>
            ) : null}
            {state === "error" ? (
              <p className="mt-4 text-sm text-blue-300" role="alert">
                {t.contact.error}
              </p>
            ) : null}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  icon: typeof User;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  multiline?: boolean;
}

function Field({
  id,
  label,
  icon: Icon,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  multiline,
}: FieldProps) {
  const classes =
    "w-full rounded-xl border border-white/15 bg-white/10 py-4 pl-12 pr-4 text-white outline-none transition placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/30";

  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-2 block text-sm text-slate-300">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-slate-400" />
        {multiline ? (
          <textarea
            id={id}
            name={id}
            rows={5}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className={`${classes} resize-none`}
            placeholder={label}
          />
        ) : (
          <input
            id={id}
            name={id}
            type={type}
            value={value}
            autoComplete={autoComplete}
            onChange={(event) => onChange(event.target.value)}
            className={classes}
            placeholder={label}
          />
        )}
      </div>
      {error ? <p className="mt-1 text-xs text-blue-300">{error}</p> : null}
    </div>
  );
}
