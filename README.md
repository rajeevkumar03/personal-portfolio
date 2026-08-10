# Meetu Malhotra — portfolio (reference-matched concept)

A second, independent design exploration of the same portfolio — see the
primary project for the original. Built with [Astro](https://astro.build) +
TypeScript, static output, no React.

**Design concept**: closely matches the look and feel of
https://arjun-bhaybhang.great-site.net/ at the user's explicit request —
black background, warm beige/latte accents, Poppins throughout, simple
fixed top nav, tagged project cards, bottom tech marquee. Colors are
original approximations of that palette (no access to their source file,
only the rendered page), not lifted values; the layout/section patterns
are recreated independently in Astro, not copied code.

Two deliberate departures from the reference, both discussed with the user
before building:
- **No Testimonials section.** Their site has real quotes from named
  clients; nothing equivalent exists for Meetu, and testimonials get
  fabricated for no one on this project — see `src/data/site.ts`'s
  `openGaps` if real ones become available later.
- **Nav never hides.** Their nav collapses behind a hamburger on mobile;
  this one wraps instead of hiding, since a hidden-with-no-fallback nav is
  exactly what broke navigation on the primary project's first draft.

This project is fully independent — separate repo, separate content data
files (same underlying facts, copied not imported), nothing shared with
the primary project.

## Local development

```bash
npm install
npm run dev
```

Opens at `http://localhost:4322` (different from the primary project's
`4321` so both can run side by side).

```bash
npm run build    # production build to dist/
npm run preview  # serve the production build locally
npm run check    # type-check .astro files
```

## Editing content

Same pattern as the primary project — everything factual lives in
`src/data/*.ts`, typed, nothing in markup:

| File | Covers |
|---|---|
| `src/data/site.ts` | Name, headline, bio, copy-paste bio, `identityTicker` (the role tags in About), contact links |
| `src/data/roles.ts` | Career history |
| `src/data/projects.ts` | Work section cards — each cross-references its source role in `roles.ts` |
| `src/data/education.ts` | Degrees |
| `src/data/publications.ts` | Research publications |
| `src/data/credentials.ts` | Certifications, fellowships, memberships |
| `src/data/skills.ts` | Skill groups (About) — `TechMarquee.astro` pulls a curated subset directly, edit that component's `tools` array to change the marquee |
| `src/data/talks.ts`, `src/data/volunteering.ts` | Empty by design — see `openGaps` in `site.ts` |

## Assets

Same structure as the primary project: `src/assets/headshot.jpg`
(optimized inline use), `public/images/headshot-download.jpg` (download
link + JSON-LD `image`), `public/images/og-default.jpg` (regenerate with
`node scripts/generate-og-image.mjs` if headline copy changes),
`public/favicon.svg`.

## Fonts

Self-hosted Poppins (matches the reference site's actual typeface),
latin-subset, `font-display: swap`, kept under `src/fonts/` (not
`public/`) so Vite resolves/hashes them correctly under any deploy base
path.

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
`src/lib/paths.ts`'s `withBase()` or `src/lib/seo.ts`'s `absoluteUrl()`, so
the whole site works correctly whether served from the domain root or
`/<repo-name>/`. Route any new root-relative reference through one of those
two helpers.
