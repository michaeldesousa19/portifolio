# Michael de Sousa — Portfolio

Personal site for **Michael de Sousa**, software developer and AI engineer.

Dark SaaS-style layout (glow, glass, indigo/violet) with original copy, structure, and implementation. The page is a single-scroll site: hero, about, projects, skills, certifications, and contact.

Live stack: **React 19**, **TypeScript**, **Vite**, **Tailwind CSS 4**, **Framer Motion**.

## Run

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

Dev server is Vite’s default (`http://localhost:5173`).

## Languages

The site ships in **Portuguese**, **Spanish**, and **English**. Use the PT / ES / EN switch in the navbar. The choice is stored in `localStorage`.

Edit translations in:

- `src/i18n/pt.ts`
- `src/i18n/es.ts`
- `src/i18n/en.ts`

## Edit content

Identity and links live in `src/data/`. Translatable copy lives in `src/i18n/`. You do not need to change component structure to update the page.

| File | What to edit |
|------|----------------|
| `src/data/site.ts` | Name, email, phone, social links |
| `src/data/projects.ts` | Project cards, GitHub / demo URLs, screenshots |
| `src/data/skills.ts` | Tech stack groups |
| `src/data/experience.ts` | Timeline |
| `src/data/certifications.ts` | Certificates |

Project covers live in `public/projects/`. Certificates in `public/certs/`.

## Project layout

```
src/
  components/     # sections, modal, interactive project demos
  data/           # site identity and project metadata
  i18n/           # PT / ES / EN strings
  hooks/
  lib/
public/           # favicon, OG image, screenshots, PDFs
```

Interactive previews for featured projects live in `src/components/demos/` (scanner, fraud, Aegis, Sentinel, username checker).

## Contact form

The form validates input, then opens the visitor’s email client with a pre-filled `mailto:` to `site.email` (`src/data/site.ts`). No backend is required.

## GitHub Pages

```bash
npm run build
```

Publish the `dist/` folder (Settings → Pages → GitHub Actions, or any static host). If the site is served from a subpath, set Vite `base` in `vite.config.ts`.

## License

Personal portfolio. Add a license file if you want to specify terms for reuse.
