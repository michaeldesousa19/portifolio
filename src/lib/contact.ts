import { site } from "../data/site";
import type { ContactPayload } from "../types";

export async function submitContact(payload: ContactPayload): Promise<void> {
  const subject = `Contato pelo portfólio — ${payload.name}`;
  const body = `Nome: ${payload.name}\nE-mail: ${payload.email}\n\n${payload.message}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
}
