# Bondorenko landing — rules for agents

Astro 7, static, one page, English only. Plain CSS (scoped `<style>` per component + `src/styles/global.css`). No Tailwind, no JS frameworks. Motion: GSAP 3.15 (ScrollTrigger, SplitText) — generic `data-reveal` / `data-reveal-stagger` / `data-parallax` in `src/lib/motion.ts` + `src/styles/motion.css`; section-specific animations (About fill, Services stack, FAQ accordion, Hero intro) live in each section's `<script>`. Always respect `prefers-reduced-motion` and keep content visible without JS.

**Read first:** `design/SPEC.md` — per-section build spec (sizes, assets, behaviour). Where SPEC.md and this file disagree on **units, breakpoints or widths**, this file wins (SPEC.md predates the rem migration). `DESIGN.md` in the repo root and `../site/` are outdated — ignore them.

## Sources of truth (priority)
1. `design/desktop/*.png` (1440 wide, 1:1) and `design/mobile/*.png` (390 wide, 1:1). `design/buttons-states.png` for button states.
2. `src/data/content.ts` — ALL copy. Never hardcode or invent text. `\n` = line break (class `pre-line`).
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
- Tokens (desktop rem / mobile rem / floor): display 6.25/3/32px · h3 3/1.75/20px · h4 2.5/1.75/20px · l 2/1.125/16px · m 1.4375/1/12px · s 1.125/0.875/11px · pad 1.25/1 · gap 1.25/0.75.
- Vertical spacing tokens (desktop rem / mobile rem)
  - `--space-section` 12.5 / 6 for top and bottom content section padding and footer top padding.
  - `--space-head` 6.25 / 3 from a section header to its content.
  - `--space-block` 3.125 / 2 between major blocks within a section.
  - `--space-eyebrow` 1.5 / 1 from an eyebrow to its heading.
- Unclassed text inherits the root size (about 4.27px at 480) with no floor — every piece of real copy needs a type class/token or a one-off `max(calc(Npx * var(--floor, 1)), Xrem)`.
- Buttons are `nowrap` with floored text — check 480–1024 for overflow.

## Copy
- **No hanging prepositions.** A line must never end on a/an/the/to/of/in/on/at/by/for/from/with/as/and/or/but — put a non-breaking space after them. All strings in `content.ts` go through `nbsp()` from `src/lib/nbsp.ts`. New strings too.

## Code
- Tokens only (`--ink`, `--gray`, `--line` … and type classes `.t-display`, `.t-h3`, `.t-h4`, `.t-l`, `.t-m`, `.t-s`, `.eyebrow`). Hardcode only a Figma one-off.
- Radius 0, no shadows. Semantic HTML: one `h1`, `h2` per section, `h3` for cards. Visible focus.
- Images via `astro:assets` from `src/assets/img/`, `loading="lazy"` except the hero. For frame-bound desktop images, calculate `sizes` from their share of `min(100vw, 1920px)` after padding and gaps. One full `.grid-2` column is about `48.33vw` up to 1920px and `928px` above it. A narrower image uses its actual width.
- Each section file starts with a header comment naming its Figma node ids (desktop + mobile).
- No new npm dependencies without asking.

## Ownership (shared checkout)
- **Foundation** (only the orchestrator or the foundation task edits): `src/styles/global.css`, `src/components/ui/*`, `src/layouts/Base.astro`, `src/pages/index.astro`, `src/data/content.ts`, `src/lib/*`, `AGENTS.md`, `design/*`. Need a change there → write it in your report.
- Section files are assigned per task. Touch only the files your task names.
- Do **not** commit, do not run `git` commands that change state, do not run `npm run build` while other agents work (shared `dist/`) — the orchestrator builds and commits.

## Verify
- Dev server: the orchestrator keeps one running on **`http://localhost:4330/`** (hot reload). Port 4321 belongs to another project — never use it. If 4330 is not up: `npx astro dev --port 4330 &`.
- Screenshots: `node scripts/shots.mjs WIDTH OUT.png [URL]` — full page, real viewport height (100vh/100svh behave normally), prints page height and a `⚠ HORIZONTAL SCROLL` warning if the page overflows. Put images in `/private/tmp/papa-shots/`.
- Check widths **2400, 1920, 1440, 1024, 768, 480** and mobile **479, 430, 390, 375, 320**. No horizontal scroll anywhere. Use `design/desktop/*` as the 80% scale reference at 1440 and compare 390 with `design/mobile/*`.
- Report: files changed, what you checked, deviations you could not fix, questions. **If anything is unclear, ask instead of guessing.**
