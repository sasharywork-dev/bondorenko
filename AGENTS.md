# Bondorenko landing — rules for agents

Astro 7, static, one page, English only. Plain CSS (scoped `<style>` per component + `src/styles/global.css`). No Tailwind, no JS frameworks, no animations. JS only for the mobile menu toggle.

**Read first:** `design/SPEC.md` — per-section build spec (sizes, assets, behaviour). Where SPEC.md and this file disagree on **units, breakpoints or widths**, this file wins (SPEC.md predates the rem migration). `DESIGN.md` in the repo root and `../site/` are outdated — ignore them.

## Sources of truth (priority)
1. `design/desktop/*.png` (1440 wide, 1:1) and `design/mobile/*.png` (390 wide, 1:1). `design/buttons-states.png` for button states.
2. `src/data/content.ts` — ALL copy. Never hardcode or invent text. `\n` = line break (class `pre-line`).
3. Figma file `Zlo0BTXsSS3UMq96JK6vhX` (read-only, never edit). Node ids are listed in SPEC.md and in each section's header comment.

## Fluid layout (rem)
- **All sizes in rem. Figma px / 16 = rem.** 1px hairlines stay px.
- Root font-size (global.css):
  - `≥ 480px`: `clamp(5.333px, calc(100vw / 90), 21.333px)` → 1rem = 16px at 1440; the whole desktop page scales proportionally from 480 to 1920. Above 1920 it stops growing.
  - `< 480px`: `calc(100vw / 24.375)` → 1rem = 16px at 390; the mobile layout scales with the viewport.
- **One breakpoint: `@media (max-width: 479.98px)`** = mobile layout (the 390 frames). Each section restyles itself in one such block at the end of its `<style>`, using mobile Figma px / 16. No other breakpoints (no 900, no 1024).
- **Width:** content lives in `.frame` (width 90rem = 1440 design px, max 1920px real, centred). Mobile: `.frame` is 24.375rem = full width.
- **Full-bleed:** section background colours, background photos and horizontal divider lines must reach the viewport edges at any width (check 2400). Structure:
  `<section class="band …">` (full width, owns the bg colour) → optional `<div class="band-bg">` (absolute cover layer for photos) → `<div class="frame">content</div>`.
- **Text floors.** Real copy must not shrink below readable size: body/links/buttons ≥ 12px, captions ≥ 10px, headings ≥ 20px. The type tokens in global.css already do this with `max(calc(Npx * var(--floor, 1)), Xrem)`; use them. For one-off sizes write the same pattern. Illustrations (map image, step sketches, big decorative numbers, the footer wordmark) scale freely — no floor.
- If floored text no longer fits at narrow desktop widths (480–900), fix locally (allow wrapping, let a box grow in height, reduce a gap). Never let text overlap or overflow its block. **1440 and 390 must stay pixel-identical to the screenshots.**

## Foundation API (global.css)
- `.band`: full width, `overflow: hidden`, `isolation: isolate`. Put the bg colour here.
- `.band-bg`: absolute cover layer, `z-index: -1` (above band colour, below content). Its `<img>` needs `width:100%; height:100%; object-fit:cover`.
- `.frame`: 90rem wide (max 1920px), centred, already has `padding-inline: var(--pad)`; full width on mobile. Don't add `.container` inside it. Full-bleed divider lines go outside `.frame` (or as a `.band` pseudo-element).
- `.grid-2` → one column below 480. `.mock` turns floors off.
- Tokens (desktop rem / mobile rem / floor): display 6.25/3/32px · h3 3/1.75/20px · h4 2.5/1.75/20px · l 2/1.125/16px · m 1.4375/1/12px · s 1.125/0.875/11px · sec-pad 8.75/5 · pad 1.25/1 · gap 1.25/0.75.
- Unclassed text inherits the root size (5.33px at 480) with no floor — every piece of real copy needs a type class/token or a one-off `max(calc(Npx * var(--floor, 1)), Xrem)`.
- Buttons are `nowrap` with floored text — check 480–900 for overflow.

## Copy
- **No hanging prepositions.** A line must never end on a/an/the/to/of/in/on/at/by/for/from/with/as/and/or/but — put a non-breaking space after them. All strings in `content.ts` go through `nbsp()` from `src/lib/nbsp.ts`. New strings too.

## Code
- Tokens only (`--ink`, `--gray`, `--line` … and type classes `.t-display`, `.t-h3`, `.t-h4`, `.t-l`, `.t-m`, `.t-s`, `.eyebrow`). Hardcode only a Figma one-off.
- Radius 0, no shadows. Semantic HTML: one `h1`, `h2` per section, `h3` for cards. Visible focus.
- Images via `astro:assets` from `src/assets/img/`, `loading="lazy"` except the hero. Update `sizes` attributes to the new scaling (desktop image width ≈ its rem width × viewport/90, capped at 1920/1440 of the design px).
- Each section file starts with a header comment naming its Figma node ids (desktop + mobile).
- No new npm dependencies without asking.

## Ownership (shared checkout)
- **Foundation** (only the orchestrator or the foundation task edits): `src/styles/global.css`, `src/components/ui/*`, `src/layouts/Base.astro`, `src/pages/index.astro`, `src/data/content.ts`, `src/lib/*`, `AGENTS.md`, `design/*`. Need a change there → write it in your report.
- Section files are assigned per task. Touch only the files your task names.
- Do **not** commit, do not run `git` commands that change state, do not run `npm run build` while other agents work (shared `dist/`) — the orchestrator builds and commits.

## Verify
- Dev server: the orchestrator keeps one running on **`http://localhost:4330/`** (hot reload). Port 4321 belongs to another project — never use it. If 4330 is not up: `npx astro dev --port 4330 &`.
- Screenshots: `node scripts/shots.mjs WIDTH OUT.png [URL]` — full page, real viewport height (100vh/100svh behave normally), prints page height and a `⚠ HORIZONTAL SCROLL` warning if the page overflows. Put images in `/private/tmp/papa-shots/`.
- Check widths **2400, 1920, 1440, 1024, 768, 480** and mobile **479, 430, 390, 375, 320**. No horizontal scroll anywhere. Compare 1440 with `design/desktop/*` and 390 with `design/mobile/*`.
- Report: files changed, what you checked, deviations you could not fix, questions. **If anything is unclear, ask instead of guessing.**
