# Project Instructions — dirthaven.net

Standing rules for all projects: https://dirthaven.net/ai (source: `public/ai.md`). This file adds project-specific context.

Project size: **Ongoing** → AGENTS.md + SPEC.md + git.

## Working Rules
- **Clarify before building**: If a request is unclear, ask 1–3 targeted questions (with your recommended option) and wait. Do not fill gaps with guesses.
- **Run to completion once clear**: No progress check-ins or "should I proceed?" pauses. Make the edits, run `npm run build`, fix any errors, and report back only when done and verified.

## Stack & Commands
- **Stack**: Astro 5 (static output), TypeScript, Markdown content collections. Deployed on Vercel.
- **Node**: 18.20.8+ (Astro 5 minimum). Dev machine uses nvm-windows.
- `npm run dev` → `localhost:4321` · `npm run build` → `dist/` · `npm run preview`
- No test suite. `npm run build` is the check (schema validation + type errors).

## Code Map
| Path | Purpose |
| :--- | :--- |
| `public/ai.md` | Coding-agent instructions. **Single source** — served raw at `/ai.md` and as plain text at `/ai`. |
| `src/pages/ai.ts` | Endpoint that serves `public/ai.md` as plain text at `/ai`. |
| `src/pages/index.astro` | Home: lists published posts. |
| `src/pages/about.astro` | About page. |
| `src/pages/blog/[...slug].astro` | Individual post route. |
| `src/pages/tags/[tag].astro` | Posts filtered by tag. |
| `src/content.config.ts` | Blog frontmatter schema (Zod). |
| `src/content/blog/` | Blog posts (`.md`/`.mdx`). |
| `src/layouts/BaseLayout.astro` | Page shell: head, header, footer. |
| `src/layouts/BlogPostLayout.astro` | Post page layout. |
| `src/components/Header.astro` | Logo + nav. |
| `src/components/Footer.astro` | Pipe-separated footer links. |
| `src/components/PostCard.astro` | Post preview card for listings. |
| `public/dh.css` | **Shared look for the site and all apps** (tokens, backdrop/strip, links, footer, cards, app shell). Served at `https://www.dirthaven.net/dh.css`. See *Shared styles*. |
| `src/styles/global.css` | Site-only styles (typography scale, nav, post list, prose). Imports `public/dh.css` first. |
| `src/assets/` | Logo (`dirthaven-logo.webp`, white on transparent) and home-page photo (`doll.jpg`). |
| `public/images/` | Static files served as-is. `dirthaven-logo-black.png`: black-on-transparent logo, kept for use elsewhere (not used on the site). |
| `vercel.json` | Headers, plain-text type for `/ai`, `ai.dirthaven.net` + legacy `/ai-persona*` redirects. |
| `SPEC.md` | Mission, design system, roadmap, decisions log. |

## Shared styles (`public/dh.css`)
One stylesheet styles dirthaven.net, BlastForge (`drums.`) and Black Metal Xerox (`xerox.`). **Edit the look here, never in an app.**
- **Site:** `src/styles/global.css` does `@import "../../public/dh.css"` (Vite inlines it), then adds site-only rules.
- **Apps:** each app's `vite.config.ts` injects `<link rel="stylesheet">` to it as the first stylesheet: production URL on build; in dev, `localhost:4321/dh.css` if this site's dev server is running, else production. Override with `DH_CSS=<url>`. To preview a `dh.css` change in an app, run `npm run dev` here and in the app.
- **Deploy order:** a change goes live in all apps the moment this site deploys. Deploy the site *before* any app change that depends on new `dh.css` rules. Removing or renaming a selector here can break the apps: grep both app repos first.
- **What belongs here:** anything two or more of the three use. App-only rules stay in the app; site-only rules stay in `global.css`.
- **App shell section:** `.app`, `.app-header`, `.logo`, `.tagline`, `.section-title`, `.link-btn`, `.pipe`, `.check`, `.error`, input styling. Scoped rules use `:where(.app)` (zero specificity) so an app's own CSS always wins; keep it that way.
- **Strip width:** backdrop band, speckle and fray all follow `--strip-width` (site 760px). Apps set it on `:root` so content fits the solid core (~68%): Xerox 2200px, BlastForge 2650px.
- **Footer:** apps use the site markup: `footer.site-footer > ul.footer-links > li`, extra text in `.footer-credit`.
- `vercel.json` sends `Access-Control-Allow-Origin: *` on everything; Vercel's default `max-age=0, must-revalidate` means apps pick up changes on next load.

## Styling
Raw black metal demo-tape (tokens in `public/dh.css` `:root`; design notes in SPEC.md §2):
- Washed-out black content strip down the middle; muted red (`#5e1a22`) bleeding out both sides; SVG photocopy grain. No background images.
- Muted blood-red bracketed links (`[text]`, `#c4434f`), bone text (`#d9d2c5`).
- Typewriter font (Special Elite) for card headers, post titles, prose `h2`.
- Flat `.dh-card` panels with faded red borders; no glass/blur.
- Pipe-separated compact inline navigation and footers.
