# Investhouse landing — rules for agents

Astro 7, static, one landing page in English and Russian. Plain CSS (scoped `<style>` per component + `src/styles/global.css`). No Tailwind, no JS frameworks. Motion: GSAP 3.15 (ScrollTrigger, SplitText) — generic `data-reveal` / `data-reveal-stagger` / `data-parallax` in `src/lib/motion.ts` + `src/styles/motion.css`; section-specific animations (About fill, Services stack, FAQ accordion, Hero intro) live in each section's `<script>`. Always respect `prefers-reduced-motion` and keep content visible without JS.

**Read first:** `design/SPEC.md` — per-section build spec (sizes, assets, behaviour). This file governs locales, fonts, units, breakpoints and widths when the older spec differs. `DESIGN.md` in the repo root and `../site/` are outdated — ignore them.

## Sources of truth (priority)
1. `design/desktop/*.png` (1440 wide, 1:1) and `design/mobile/*.png` (390 wide, 1:1). `design/buttons-states.png` for button states.
2. `src/data/content.en.ts` and `src/data/content.ru.ts` — all copy. The locale files share the same type. Never hardcode or invent text. `\n` = line break (class `pre-line`).
3. Figma file `Zlo0BTXsSS3UMq96JK6vhX` (read-only, never edit). Node ids are listed in SPEC.md and in each section's header comment.

## Fluid layout (rem)
- **All sizes in rem. Figma px / 16 = rem.** 1px hairlines stay px.
- Root font-size (global.css):
  - `≥ 480px`: `clamp(4.2664px, calc(100vw / 112.5), 17.0664px)` → 1rem = 12.8px at 1440. Desktop uses 80% of design scale and grows proportionally from 480 to 1920, then caps.
  - `< 480px`: `calc(100vw / 24.375)` → 1rem = 16px at 390; the mobile layout scales with the viewport.
- **One breakpoint: `@media (max-width: 479.98px)`** = mobile layout (the 390 frames). Each section restyles itself in one such block at the end of its `<style>`, using mobile Figma px / 16. No other breakpoints (no 900, no 1024).
- **Width:** `.frame` fills the viewport up to 1920px and is centred above that. Content has `--pad` on each side. Mobile also uses the full viewport width.
- **Full-bleed:** section background colours, background photos and horizontal divider lines must reach the viewport edges at any width (check 2400). Structure:
  `<section class="band …">` (full width, owns the bg colour) → optional `<div class="band-bg">` (absolute cover layer for photos) → `<div class="frame">content</div>`.
- **Text floors.** Real copy must not shrink below readable size: body/links/buttons ≥ 12px, captions ≥ 10px, headings ≥ 20px. The type tokens in global.css already do this with `max(calc(Npx * var(--floor, 1)), Xrem)`; use them. For one-off sizes write the same pattern. Illustrations (map image, step sketches, big decorative numbers, the footer wordmark) scale freely — no floor.
- If floored text no longer fits at narrow desktop widths (especially 480–1024), fix locally (allow wrapping, let a box grow in height, reduce a gap). Never let text overlap or overflow its block. **The desktop screenshots are the design reference at 80% scale. Use the mobile screenshots for the 390px layout, with vertical spacing set by the Foundation API.**

## Foundation API (global.css)
- `.band`: full width, `overflow: hidden`, `isolation: isolate`. Put the bg colour here.
- `.band-bg`: absolute cover layer, `z-index: -1` (above band colour, below content). Its `<img>` needs `width:100%; height:100%; object-fit:cover`.
- `.frame`: `width: 100%; max-width: 1920px; margin-inline: auto; padding-inline: var(--pad)`. Don't add `.container` inside it. Full-bleed divider lines go outside `.frame` (or as a `.band` pseudo-element).
- `.grid-2`: two equal columns separated by `--gap`, switching to one column below 480. `.mock` turns floors off.
- Tokens (desktop rem / mobile rem / floor): display 6.25/3/32px · h3 3/1.75/20px · h4 2.5/1.75/20px · l 2/1.125/16px · m 1.4375/1/12px · s 1.125/0.875/11px · pad 3.125/1 · gap 1.5625/0.75 (40/20px at 1440; footer keeps 1.25rem side padding).
- Vertical spacing tokens (desktop rem / mobile rem)
  - `--space-section` 12.5 / 6 for top and bottom content section padding and footer top padding.
  - `--space-head` 6.25 / 3 from a section header to its content.
  - `--space-block` 3.125 / 2 between major blocks within a section.
  - `--space-eyebrow` 1.5 / 1 from an eyebrow to its heading.
- Unclassed text inherits the root size (about 4.27px at 480) with no floor — every piece of real copy needs a type class/token or a one-off `max(calc(Npx * var(--floor, 1)), Xrem)`.
- Buttons are `nowrap` with floored text — check 480–1024 for overflow.

## Locales and copy
- Astro i18n serves English at `/` and Russian at `/ru/`. Both routes render `src/layouts/Landing.astro`. Use `localePath()` from `src/lib/locale.ts` for locale links so they respect `import.meta.env.BASE_URL`, including `/bondarenko` on GitHub Pages.
- Components read copy with `getContent(Astro.currentLocale)` from `src/data/content.ts`. Keep English and Russian content in sync. Russian translation drafts require review by a native editor.
- `getContent()` applies `nbsp()` from `src/lib/nbsp.ts` to display strings. English keeps short words with the following word. Russian additionally keeps one- and two-letter words (including short prepositions and conjunctions) with the following word, joins an em dash to preceding text, and joins numbers with км, мин, м², мес. and %. Use narrow nonbreaking spaces in Russian prices.

## Blog
- Posts are Markdown in `src/content/blog/<locale>/<slug>.md` (collection in `src/content.config.ts`, frontmatter: `title`, `description`, `date`, `draft`). The same slug in `en/` and `ru/` = translations; the language switcher links them, or falls back to the other blog list.
- `draft: true` shows a "draft" label and adds `noindex`. Remove it once the copy and facts are reviewed. Keep numbers consistent with `content.*.ts` (prices, timings, residence-permit threshold).
- Pages: `src/pages/blog/` and `src/pages/ru/blog/` → `src/components/blog/` (BlogPage shell with `<Header light />`, BlogIndex, BlogPost). Helpers in `src/lib/blog.ts`. UI copy is `blog` in the locale files.
- Nav hrefs in the copy are `#section` or a path relative to the locale root (`blog/`); render them with `navHref()` from `src/lib/locale.ts`.

## Fonts
- Use `--font-head` for `.t-display` (including the hero H1), `.t-h3`, `.t-h4`, the About statement, investor yield, Services step numbers, payment percentages and footer wordmark. Headings track at −3%. English uses Host Grotesk 400. Russian uses Mazzard M Light 350 via `:lang(ru)`.
- Use `--font-body` for all other copy. Inter Variable 400 with optical size fixed at 32 renders Inter Display in both languages. Body tracking is −1%.
- Mazzard M Light in `src/assets/fonts/` is by Oleh Lishchuk / Pepper Type. The local TTF includes a copyright notice and no licence text. Pepper Type lists Light as free and offers a separate Web licence option. [Foundry listing](https://pprtype.com/fonts/mazzard-m)

## Code
- Tokens only (`--ink`, `--gray`, `--line` … and type classes `.t-display`, `.t-h3`, `.t-h4`, `.t-l`, `.t-m`, `.t-s`, `.eyebrow`). Hardcode only a Figma one-off.
- Radius 0, no shadows. Semantic HTML: one `h1`, `h2` per section, `h3` for cards. Visible focus.
- Images via `astro:assets` from `src/assets/img/`, `loading="lazy"` except the hero. For frame-bound desktop images, calculate `sizes` from their share of `min(100vw, 1920px)` after padding and gaps. One full `.grid-2` column is about `48.33vw` up to 1920px and `928px` above it. A narrower image uses its actual width.
- Each section file starts with a header comment naming its Figma node ids (desktop + mobile).
- No new npm dependencies without asking.

## Ownership (shared checkout)
- **Foundation** (only the orchestrator or the foundation task edits): `src/styles/global.css`, `src/components/ui/*`, `src/layouts/*`, `src/pages/*`, `src/data/content*.ts`, `src/lib/*`, `AGENTS.md`, `design/*`. Need a change there → write it in your report.
- Section files are assigned per task. Touch only the files your task names.
- Do **not** commit, do not run `git` commands that change state, do not run `npm run build` while other agents work (shared `dist/`) — the orchestrator builds and commits.

## Verify
- Dev server: the orchestrator keeps one running on **`http://localhost:4321/`** (hot reload). Check both `/` and `/ru/`.
- Screenshots: `node scripts/shots.mjs WIDTH OUT.png URL` — full page, real viewport height (100vh/100svh behave normally), prints page height and a `⚠ HORIZONTAL SCROLL` warning if the page overflows. Put images in `/private/tmp/papa-shots/`. Use `--use-mock-keychain --password-store=basic` for all headless Chrome runs on macOS.
- Check widths **2400, 1920, 1440, 1024, 768, 480** and mobile **479, 430, 390, 375, 320**. No horizontal scroll anywhere. Use `design/desktop/*` as the 80% scale reference at 1440 and compare 390 with `design/mobile/*`.
- Report: files changed, what you checked, deviations you could not fix, questions. **If anything is unclear, ask instead of guessing.**
