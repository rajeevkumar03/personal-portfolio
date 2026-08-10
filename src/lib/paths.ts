// See the primary project's src/lib/paths.ts for the full rationale: any
// hand-written root-relative href/src needs to go through this so it still
// resolves once deployed under a GitHub Pages project subpath.
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL; // always has a trailing slash
  if (path === '/') return base;
  return base.replace(/\/$/, '') + path;
}
