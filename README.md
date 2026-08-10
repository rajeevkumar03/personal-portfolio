# Meetu Malhotra — portfolio (noir / command-palette concept)

A second, independent design exploration of the same portfolio — see the
primary project for the original. Built with [Astro](https://astro.build) +
TypeScript, static output, no React.

**Design concept**: dark, terminal-adjacent ("night shift"), built around a
command palette (`⌘K` / `Ctrl+K`) as primary navigation, with a minimal
always-visible tick-mark rail as the discoverable fallback. Dark-only by
design — the palette pattern (VS Code, Raycast, Linear) lives naturally in
dark UI, so the mood and the interaction reinforce each other rather than
being decoration layered on top. There's no light mode here; if you want
one, say so and I'll add it.

This project is fully independent of the primary one — separate repo,
separate content data files (same underlying facts, copied not imported),
separate everything. Nothing here touches the original site.

## Local development

```bash
npm install
npm run dev
```

Opens at `http://localhost:4322` (deliberately different from the primary
project's `4321` so both can run side by side).

```bash
npm run build    # production build to dist/
npm run preview  # serve the production build locally
npm run check    # type-check .astro files
```

## The command palette

`src/components/CommandPalette.astro`. Built on the native `<dialog>`
element's `showModal()` rather than a hand-rolled modal — that gives real
focus-trapping, native Escape-to-close, and a `::backdrop` for the dim/blur,
all without extra JS. The command list (sections + actions: copy email,
open LinkedIn/Scholar, download headshot) is authored once in the
component's frontmatter and serialized into a `<script type="application/json">`
tag that the inline client script reads — so there's exactly one source of
truth for the command list, not one in HTML and a duplicate in JS.

Keyboard: `⌘K`/`Ctrl+K` to open or close from anywhere, type to filter,
`↑`/`↓` to move, `Enter` to activate, `Esc` or click-outside to dismiss.

To add a new command: add an entry to `navCommands` or `actionCommands` in
that file's frontmatter — no other changes needed.

## Editing content

Same pattern as the primary project — everything factual lives in
`src/data/*.ts`, typed, nothing in markup:

| File | Covers |
|---|---|
| `src/data/site.ts` | Name, headline, bio, copy-paste bio, `identityTicker` (hero's rotating word list), contact links |
| `src/data/roles.ts` | Career history |
| `src/data/education.ts` | Degrees |
| `src/data/publications.ts` | Research publications |
| `src/data/credentials.ts` | Certifications, fellowships, memberships |
| `src/data/skills.ts` | Skill groups |
| `src/data/talks.ts`, `src/data/volunteering.ts` | Empty by design — see `openGaps` in `site.ts` |

## Assets

Same structure as the primary project: `src/assets/headshot.jpg` (optimized
inline use), `public/images/headshot-download.jpg` (download link + JSON-LD
`image`), `public/images/og-default.jpg` (regenerate with
`node scripts/generate-og-image.mjs` if headline/hero copy changes),
`public/favicon.svg`.

## Fonts

Self-hosted, latin-subset, `font-display: swap`, IBM Plex Mono (display +
mono accents) and IBM Plex Sans (body) — kept under `src/fonts/` (not
`public/`) from the start this time, so Vite resolves/hashes them correctly
under any deploy base path without the migration the primary project needed
partway through.

## Deploy — GitHub Pages

Same setup as the primary project:

1. Push to GitHub (empty repo, no README/.gitignore at creation).
2. **Settings → Pages → Source → GitHub Actions**.
3. Push to `main` — `.github/workflows/deploy.yml` builds and deploys
   automatically, auto-detecting project-repo vs. `<user>.github.io` root
   deployment and setting the base path accordingly.

Before deploying for real: replace the placeholder `SITE_URL` in
`astro.config.mjs` and `src/lib/seo.ts` with the real **domain only** (not
the repo path — the workflow adds that separately).

### Deploying under a subpath

Every hand-written root-relative href/src in this project goes through
`src/lib/paths.ts`'s `withBase()` or `src/lib/seo.ts`'s `absoluteUrl()` —
including inside the command palette's JSON command data — so the whole
site, palette included, works correctly whether served from the domain
root or `/<repo-name>/`. Route any new root-relative reference through one
of those two helpers.
