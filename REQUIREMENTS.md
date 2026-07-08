# dev-inspector — Requirements & Design Guidelines

Single source of truth for product requirements and design decisions.
The marketing site (`site/`) must stay in sync with this file — whenever a
new requirement or design guideline is added here, the site's content
and/or styling should be updated in the same session.

## Branch restriction

All website work (anything under `site/`, this file's site-sync updates,
the GitHub Pages deploy workflow) must be committed and pushed to the
**`website` branch only** — never to `main`. `main` is reserved for the
`@balajik-cmyk/dev-inspector` npm package source.

## How to use this file

1. When a new requirement (feature or design decision) comes in, add it to
   the relevant section below with a date.
2. Update the site (`site/src/App.tsx`, `site/src/app.css`) to reflect it.
3. If it's a library feature, also update `CHANGELOG.md` and `README.md`.
4. Commit both the requirement log and the site change together.

## Design guidelines

- **Theme**: dark mode by default. Background `#0f0f10`, foreground `#e8e6e1`,
  muted text `#8f8d88`, borders `#26262a`, code background `#18181b`.
- **Accent color**: white/off-white (`#e8e6e1`) — no orange or saturated
  accent colors (2026-07-08: removed orange `#ff6b47` accent site-wide).
- **Font**: Satoshi (via Fontshare CDN) with system sans-serif fallback
  stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica,
  Arial, sans-serif`). Hero `<h1>` uses a distinct sans-serif stack with
  tighter letter-spacing (`-0.02em`) for visual weight.
- **Layout**: sidebar + content rendered as a single centered flex block
  (`.layout`, `max-width: 800px; margin: 0 auto;`), not independently
  centered pieces. Sidebar is sticky (`position: sticky; top: 0;`) so nav
  stays visible while content scrolls.
- **Texture**: subtle SVG noise/grain overlay on the page background
  (`body::before`, `opacity: 0.05`, `mix-blend-mode: overlay`).
- **Code blocks**: mild glow effect via layered `box-shadow` (soft white glow,
  not a hard border).
- **Tone**: no emojis, no underlines on links/nav, minimal borders — prefer
  spacing and typography over dividing lines (Notion-release-note /
  tweet-style simplicity).
- **Content scope**: site nav is core-only — Overview, Install, Features,
  Changelog. No placeholder sections (no Tools/API/Schema) until those
  actually exist in the library.

## Feature requirements log

### 0.2.0 (2026-07-08)
- Fix: styles are now auto-injected at runtime (previously only worked via
  raw `src/` Vite imports) — zero-config styling in any bundler.
- Change: FAB launcher icon switched from crosshair to `</>` code-brackets.
- Publish: moved distribution to the public npm registry (no token/registry
  setup required to install).

### 0.1.0
- Initial release: computed CSS inspector, Figma-style spacing measurement,
  and annotations with markdown export.

## Marketing site

- Hosted on GitHub Pages via `.github/workflows/deploy-site.yml`, built from
  the `website` branch, served at
  `https://balajik-cmyk.github.io/dev-inspector/`.
- Any asset referenced in `site/src/App.tsx` must use
  `import.meta.env.BASE_URL` (not an absolute `/path`) since the site is
  served from a `/dev-inspector/` subpath.
