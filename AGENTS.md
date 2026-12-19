# Project Instructions — dirthaven.net

Standing rules for all projects: https://dirthaven.net/ai (source: `public/ai.md`). This file adds project-specific context.

Project size: **Ongoing** → AGENTS.md + SPEC.md + git.

## Working Rules
- **Clarify before building**: If a request is unclear, ask 1–3 targeted questions (with your recommended option) and wait. Do not fill gaps with guesses.
- **Run to completion once clear**: No progress check-ins or "should I proceed?" pauses. Make the edits, run `npm run build`, fix any errors, and report back only when done and verified.

## Stack & Commands
- **Canonical host is `www`**: `site` in `astro.config.mjs` is `https://www.dirthaven.net` (the apex redirects there). Never point canonical URLs at the apex.
- **Stack**: Astro 5 (static output), TypeScript, Markdown content collections. Deployed on Vercel.
- **Node**: 18.20.8+ (Astro 5 minimum). Dev machine uses nvm-windows.
- `npm run dev` → `localhost:4321` · `npm run build` → `dist/` · `npm run preview`
- No test suite. `npm run build` is the check (schema validation + type errors).

## Code Map
| Path | Purpose |
| :--- | :--- |
| `public/ai.md` | Coding-agent instructions. **Single source** — served raw at `/ai.md` and as plain text at `/ai`. |
| `src/pages/ai.ts` | Endpoint that serves `public/ai.md` as plain text at `/ai`. |
| `src/data/footer.ts` | **Footer links + credit for the site and all apps.** Edit footer content here only. |
| `src/pages/dh.js.ts` | Generates `/dh.js` (the `<dh-footer>` element for apps) from `src/data/footer.ts`. |
| `src/pages/index.astro` | Home: lists published posts. |
| `src/pages/about.astro` | About page. |
| `src/pages/blog/[...slug].astro` | Individual post route. |
| `src/pages/tags/[tag].astro` | Posts filtered by tag. |
| `src/content.config.ts` | Blog frontmatter schema (Zod). |
| `src/content/blog/` | Blog posts (`.md`/`.mdx`). |
| `src/layouts/BaseLayout.astro` | Page shell: head (canonical, Open Graph/Twitter with `image`; posts pass `published`/`modified` → `og:type` article), header, footer. |
| `src/layouts/BlogPostLayout.astro` | Post page layout. |
| `src/components/Header.astro` | Logo + nav. |
| `src/components/Footer.astro` | Pipe-separated footer links. |
| `src/components/PostCard.astro` | One index row (date gutter, title, description, tags) for home and tag pages. |
| `src/components/TagList.astro` | Tags as slash-separated plain links. |
| `src/utils/date.ts` | `dotDate()`: the site's one date format, `2026.12.09`. |
| `public/dh.css` | **Shared look for the site and all apps** (tokens, backdrop/strip, links, footer, cards, app shell). Served at `https://www.dirthaven.net/dh.css`. See *Shared styles*. |
| `src/styles/global.css` | Site-only styles (typography scale, nav, post list, prose). Imports `public/dh.css` first. |
| `src/assets/` | Logo (`dirthaven-logo.webp`, white on transparent) and home-page photo (`doll.jpg`). |
| `public/images/` | Static files served as-is. `dirthaven-logo-black.png`: black-on-transparent logo, kept for use elsewhere (not used on the site). |
| `public/images/og/` | Social preview cards, 1200×630 JPG: `dirthaven.jpg` (default), `blastforge.jpg`, `xerox.jpg`. Posts pick one with `image:` frontmatter; **the apps' `index.html` link here too**, so don't rename them without updating both app repos. |
| `src/pages/sitemap.xml.ts` | `/sitemap.xml`: home, about, published posts (with lastmod), tag pages. Linked from `public/robots.txt`. No dependency. |
| `vercel.json` | Headers, plain-text type for `/ai`, `ai.dirthaven.net` + legacy `/ai-persona*` redirects. |
| `SPEC.md` | Mission, design system, roadmap, decisions log. |

## Shared styles and templates (`dh.css`, `dh.js`)
This site is the source of truth for the look *and* shared markup of dirthaven.net, BlastForge (`drums.`) and Black Metal Xerox (`xerox.`). **Edit them here, never in an app.**
- **Styles:** `public/dh.css`. **Templates:** `src/pages/dh.js.ts` → `/dh.js` (custom elements), fed by data files like `src/data/footer.ts` that the site's own components also use. New shared markup (e.g. a header) follows the same pattern: data file → Astro component for the site + custom element in `dh.js` for apps.
- **Site:** `src/styles/global.css` does `@import "../../public/dh.css"` (Vite inlines it), then adds site-only rules.
- **Apps:** each app's `vite.config.ts` (`dirthaven` plugin) injects `dh.css` as the first stylesheet and `dh.js` as a deferred script. Origin: production (`https://www.dirthaven.net`) on build; in dev, `http://localhost:4321` if this site's dev server is running, else production. Override with `DH_ORIGIN=<origin>`. To preview a change in an app, run `npm run dev` here and in the app.
- **Deploy order:** a change goes live in all apps the moment this site deploys. Deploy the site *before* any app change that depends on new `dh.css` rules or `dh.js` elements. Removing or renaming a selector or element here can break the apps: grep both app repos first.
- **What belongs here:** anything two or more of the three use. App-only rules stay in the app; site-only rules stay in `global.css`.
- **App shell section:** `.app`, `.app-header`, `.logo`, `.tagline`, `.section-title`, `.dh-label`, `.link-btn`, `.pipe`, `.check`, `.error`, input styling. Scoped rules use `:where(.app)` (zero specificity) so an app's own CSS always wins; keep it that way.
- **Strip width:** backdrop band, speckle and fray all follow `--strip-width` (site 760px). Apps set it on `:root` so content fits the solid core (~68%): Xerox 2200px, BlastForge 2650px.
  Apps keep their own width; only the site uses the narrow 520px column. De-boxing an app means the flat look and small type, not the narrow layout.
- **Font sizes:** only through tokens in `dh.css` `:root`. Rules use **role** tokens (`--fs-micro` … `--fs-logo`), never raw px/rem or the raw scale (`--fs-2xs` … `--fs-3xl`, 10/11/12/13/15/18/24/34px). One tier everywhere: apps use the site values (no overrides). Check: `grep -rnE "font-size:\s*[0-9]" src public` must return nothing.
- **No boxes:** group by space, alignment and `.dh-label` (tiny uppercase label + hairline). Links and `[buttons]` are bone; red (`--link`) is the accent for hover, current, selected. App inputs and selects are underline-only (no box). `.dh-card` is gone everywhere (2026-12-19). The sequencer grid is the one thing that keeps cells.
- **Footer:** links and credit live in `src/data/footer.ts`; the site renders them in `Footer.astro`, apps through `<dh-footer>` (hrefs made absolute). Apps put their own line in `<dh-footer><div class="footer-credit">…</div></dh-footer>`. The element adds the link row before its children and the © row after them, and never moves the children (Preact owns them in BlastForge). Footer text is pinned to 12px in `dh.css`.
- `vercel.json` sends `Access-Control-Allow-Origin: *` on everything; Vercel's default `max-age=0, must-revalidate` means apps pick up changes on next load.

## Styling
Raw black metal demo-tape (tokens in `public/dh.css` `:root`; design notes in SPEC.md §2):
- Washed-out black content strip down the middle; muted red (`#5e1a22`) bleeding out both sides; SVG photocopy grain. No background images.
- Bone links and `[bracketed]` buttons; muted blood red (`#c4434f`) only on hover/current/selected. Bone text (`#d9d2c5`).
- System typewriter mono (`--type`: Courier New) for card headers, post titles, prose `h2`. **No web fonts** on the site or apps.
- No boxes on the site: section labels with hairlines, dates hung in a left gutter, one huge title per page.
- Pipe-separated compact inline navigation and footers.
