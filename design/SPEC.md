# Investhouse landing — build spec

One-page landing, **English only, no animations** (no scroll effects, no transitions, no sticky-stack effects). Links go nowhere for now (`href="#"`, or `#section` anchors for nav).
Stack: Astro 7 (`landing/`), plain CSS (scoped `<style>` in each component + `src/styles/global.css`). No Tailwind, no JS frameworks. JS only where unavoidable (mobile menu toggle, FAQ uses native `<details>`).

## Sources of truth (in priority order)
1. `design/desktop/*.png` — Figma desktop sections at 1:1 (1440 px wide).
2. `design/mobile/*.png` — Figma mobile sections at 1:1 (390 px wide). `11-menu.png` = mobile menu overlay.
3. `design/buttons-states.png` — button/link states (implement the final **Hover** and **Pressed** columns as instant state changes; ignore "Hover · in").
4. `src/data/content.ts` — ALL copy. Never hardcode text. `\n` in strings = line break (use class `pre-line`).
5. Figma (if you have access): file `Zlo0BTXsSS3UMq96JK6vhX`, desktop sections inside node `1:2313` (Hero `1:2325`, About `1:2347`, Services `1:2314`, Houses `1:2349`, Investors `2:160`, Location `7:160`, Payment `5:160`, FAQ `12:160`, Contacts `12:192`, Footer `12:215`); mobile: Hero `27:163`, About `27:174`, Services `27:176`, Houses `29:161`, Investors `29:182`, Location `29:202`, Payment `30:161`, FAQ `30:201`, Contacts `24:170`, Footer `30:226`, Menu `62:143`.

If screenshot and content.ts disagree on text, content.ts wins. If screenshot and this spec disagree on layout, screenshot wins.

## Global rules
- Font: Host Grotesk 400 only, letter-spacing −3% (already global). No other fonts (the Figma hero uses Golos/Inter — replace with Host Grotesk).
- Colors: tokens in `global.css` (`--ink #212121`, `--gray #666`, `--gray-2 #787878`, `--line #BFBFBF`, `--light #F2F2F2`, `--number #E6E6E6`). Radius 0 everywhere. No shadows.
- Type scale: use the classes/vars in global.css (`.t-display`, `.t-h3`, `.t-h4`, `.t-l`, `.t-m`, `.t-s`, `.eyebrow`). They already switch to mobile sizes below 900 px. Special sizes (hero H1 100, yield 140, step number 216, wordmark 270, payment % 48) — define locally with clamp in the same style (`px / 1440 * 100 vw`, capped at Figma px).
- Breakpoint: **≥ 900 px = desktop layout**, **< 900 px = mobile layout** (match the 390 mobile frames; must not break from 320 to 899). Desktop must look right from 1024 to 1920 (content scales with vw up to 1440, then stays at Figma sizes; max content width = 1440 − 2×20, centred, backgrounds full-bleed).
- Desktop grid: 20 px side padding, two equal columns, 20 px gap → right column starts at 730 px on a 1440 screen. Right-hand descriptions sit in the right column, right-aligned block, max-width 556 px (they start at x=864 on 1440).
- Section spacing: sections are stacked with **no gaps between them** (the 100 px gaps in Figma are just canvas spacing). Vertical paddings inside sections: see screenshots (typically 140 desktop / 80 mobile via `--sec-pad`).
- Lines/dividers: 1 px `--line` (`#BFBFBF`), on dark backgrounds white at 15–25 % opacity.
- Images: use `astro:assets` `<Image>`/`<Picture>` with `src/assets/img/*`, `object-fit: cover`, proper `alt`, `loading="lazy"` except the hero (eager, fetchpriority high). Give width/height or aspect-ratio to avoid layout shift.
- Semantic HTML: one `<h1>` (hero), `<h2>` per section, `<h3>` for cards. Buttons that go nowhere are `<a href="#">`. Form uses real `<form>`, `<label>` (visually hidden is fine), `<input>`/`<textarea>`, `<button type="submit">`; submit does nothing yet (`onsubmit` prevent default is fine).
- Accessibility: visible focus (global), `aria-label` on icon-only controls, mobile menu button has `aria-expanded`/`aria-controls`, menu closes on Esc and on link click.
- Reuse `src/components/ui/Button.astro`, `TextLink.astro`, `Icon.astro` and `src/lib/text.ts` (`splitArrow`). Do not edit shared files (`global.css`, `ui/*`, `content.ts`, `Base.astro`, `index.astro`) — if you need a change there, write it in your final report instead. Edit only the section files you own.

## Assets (`src/assets/`)
- `img/village.jpg` (3344×1882) — the only photo. Every photo in the design is a crop of it:
  - Hero bg: full image, `object-fit: cover` (centre).
  - Forest House photo (desktop 690×816): crop x 14.7 %–45.7 %, y 18.7 %–83.9 % of the image → use `object-position` ≈ `30% 51%` with cover; match `design/desktop/04-houses.png`.
  - Terrace House photo (690×588): crop x 53 %–87.1 %, y 44.4 %–96 % → `object-position` ≈ `84% 90%`; match screenshot.
  - Investors bg (1440×1012): crop x 19.9 %–100 %, full height → `object-position: 100% 50%`.
  - Mobile crops: same subjects, check `design/mobile/*`.
  - Tip: tune object-position until it matches the screenshot.
- `img/step-1..5.png` — service sketches (white background) for steps 1–5.
- `img/map.png` (1380×1856, @2x of 690×928) — the map incl. labels. Use as an image (no interactive map).
- `icons/whatsapp|telegram|phone|arrow-down.svg` — use via `<Icon name=…/>` (currentColor).

## Sections

### Header + Hero (`Header.astro`, `Hero.astro`) — desktop 1440×900, mobile 390×780
- Hero: full-bleed photo bg, height 100vh desktop (min 700, max 900) / 780 mobile-ish (use `min(100svh, 780px)`; min 640).
- **Bottom blur overlay**: bottom 50 % of hero: `backdrop-filter: blur(24px)` (16 px mobile) masked with `mask-image: linear-gradient(to bottom, transparent, black 70%)`, plus `linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,.35))`. Text sits above it.
- Header (inside hero, absolute top, 32 px side padding desktop, top 28): left logo "Investhouse" 15 px white; right: nav links 13 px white with 20 px gaps, then "EN" 13 px, then white button "WhatsApp us" (16 px, ink text, ~153×47, padding 14×35). Nav link hover = underline (white). Mobile: logo left, "Menu" text button right (15 px), opens MobileMenu.
- Hero bottom (desktop, 32 px side padding, bottom 40): left H1 100/100 % white (2 lines); right column (starts ~x 861, width 300) lead 16 px white lh 1.3, below it white button "See the houses" with ↓ icon, 305 wide, space-between. Mobile: H1 48, lead 16, full-width button, padding 16.
- **StickyWhatsApp** (`StickyWhatsApp.astro`, mobile only): fixed bottom-right 16 px, 56×56 ink square with white WhatsApp icon 28 px, `aria-label="WhatsApp"`. Hidden ≥ 900 px.
- **MobileMenu** (`MobileMenu.astro`, < 900 px only): full-screen ink overlay (see `mobile/11-menu.png`): top bar logo + "Close" in the same position as hero header; nav items 32 px white with 1 px white/15 % dividers; bottom: white "WhatsApp" button (icon), outline white "Telegram" button (icon), phone number 18 px white/60 % centred. Toggle via small inline script on the "Menu"/"Close" buttons, lock body scroll while open.

### About (`About.astro`) — desktop 1440×803, mobile 390×844
- Centred block (max 1204 wide desktop): eyebrow 23 gray centred, 32 px gap, paragraph 55/120 % centred two-tone (`strong` ink + `muted` #BFBFBF inline), 32 px gap, facts 23 gray. Vertically centred in the section. Mobile: min-height 100svh (≥ 844 look), eyebrow 16, text 24, facts 16, all centred.

### Services (`Services.astro`) — see `desktop/03-services.png`, `mobile/03-services.png`
- Header row: left eyebrow (23 gray) + H2 "From land to keys" (display, 2 lines); right column: description 32 px (max 556, starts x 864).
- 5 step rows, each with a 1 px top line. Desktop row: left column = title 48 + giant step number 216 px `--number` at the bottom-left; right column = description 32 (max 556), duration 23 `--gray-2`, then sketch image 563×324 (contain on white).
- After the steps: row with price line (32) left and text link (CTA) right, then section bottom padding.
- Mobile: each step is a full-viewport card (`min-height: 100svh`, white bg) with top line, title 28, description 18, duration 16 gray-2, sketch image filling the middle (`object-fit: contain`), and the step number 240 px `--number` (line-height 0.8) at the bottom-left. Price line 20 + CTA 16 after the cards. (No sticky behaviour for now.)

### Houses (`Houses.astro`) — `desktop/04-houses.png`, `mobile/04-houses.png`
- Header: H2 "Our houses" left (no eyebrow); right column description 32 + text link "Construction photo reports →" below (32 px gap).
- Two columns: left card Forest House (photo 690×816), right column Terrace House (photo 690×588) and the gray note (23, `--gray-2`) pinned to the bottom of the right column (bottom edge aligned with the left card's bottom).
- Card meta under the photo (24 px gap): row with title 48 left and info column (~392 wide) right: specs 23 ink, two gray lines (details), 12 px spacer, links "View house →" and "Book a video tour →" (23, stacked, 8 px gap).
- Mobile: one column, photo full width keeping the desktop aspect ratio, title 28, specs 16, details 16 gray, links 16, note 16 gray at the end.

### Investors (`Investors.astro`) — `desktop/05-investors.png`, `mobile/05-investors.png`
- Full-bleed photo bg + top gradient `rgba(0,0,0,.35) → transparent at 45 %`. Desktop height 1012.
- Left top (x 20, y 60): eyebrow white 80 % (23), H2 white display 2 lines. Bottom-left caption "Project visualisation" white 50 % (23).
- Right: white panel 690 wide, bottom 20, right 20, padding 32, vertical gap 32: yield "8–10%" 140 px lh 0.9; label 32; three rows with top line (label ink 23 | value gray 23, columns 1 : 1.25); primary button full width "Get the investor presentation"; footnote 23 gray.
- Mobile: eyebrow + H2 48 on photo, 200 px of photo, caption 14, then white panel full width (padding 20): yield 72, label 20, rows 16 (label column 120 px), button, footnote 14.

### Location (`Location.astro`) — `desktop/06-location.png`, `mobile/06-location.png`
- Left column: eyebrow, H2 "Chakvi,\nGeorgia", paragraph 32 (max 556, 40 px below H2); distances table pinned to the bottom of the column: 4 rows, top line each + bottom line on last, label ink 23 (col ~298) | value gray 23.
- Right column: map image 690×928 (top 60, bottom 20 in a 1008 section).
- Mobile: header (eyebrow, H2, paragraph 18), map full width, rows 16.

### Payment (`Payment.astro`) — `desktop/07-payment.png`, `mobile/07-payment.png`
- Header: eyebrow + H2 left, description 32 right (x 864).
- Chart: 4 columns (equal, 20 px gap), bars aligned to bottom; bar heights cumulative 30/60/90/100 % of 600 px (180/360/540/600 desktop). Each bar: top part ink (= this stage's share) with amount 32 white top-left (padding 20); lower part light (`#E7E7E4`-ish, sample from screenshot) = previous stages; percent 48 bottom-right (white on the first bar which is fully ink, ink on the others). Stage label 32 below each bar.
- Below: two rows with top line (label 23 ink left | value 23 gray in right column), then a row: CTA text link left, footnote 23 gray in right column.
- Mobile: same chart scaled to 358 width (bars 83.5 wide, 8 px gap, heights 90/180/270/300), amount 13, percent 20, labels 14 in a separate row; terms stacked (label over value); footnote 14; CTA link 16 last.

### FAQ (`Faq.astro`) — `desktop/08-faq.png`, `mobile/08-faq.png`
- Left: eyebrow + H2. Right column: 8 items as `<details>` (first one `open`), each with top line (+ bottom line on the last); summary row = question 32 + "+" / "–" sign right; answer 23 gray (max ~580). Hide the native marker. Then text link CTA 40 px below.
- Mobile: single column; question 18, answer 16, CTA 16.

### Contacts (`Contacts.astro`) — `desktop/09-contacts.png`, `mobile/09-contacts.png`
- H2 display 2 lines left (no subline on desktop; mobile shows H2 3 lines — follow content.ts, use the same text, let it wrap).
- Bento grid (desktop, 80 px below H2): left column three light cards (`#F2F2F2`, 690×260, 20 px gap, padding 40, title row = icon 40 + 16 gap + title 40, button at the bottom): WhatsApp (primary button), Telegram (secondary), phone (secondary "Call →"). Right column: ink card 690 × full height (padding 40, space-between): title "Leave a request" 40 white; form at bottom: three fields as bottom-bordered inputs (white 25 % line, placeholder white 50 % 23 px; message field taller ~56 px extra bottom padding), inverse button "Send request" full width, consent 18 white 50 %.
- Mobile: H2 48, cards stacked (padding 24, icon 28, title 28, buttons full width), form card last.

### Footer (`Footer.astro`) — `desktop/10-footer.png`, `mobile/10-footer.png`
- Ink background, padding 60 20 20. Top: tagline 32 white (2 lines) left; right column 3 sub-columns: nav links (23 white, 36 px line step), contacts (phone, email, address), messengers (WhatsApp, Telegram).
- Giant wordmark "Investhouse" white, ~270 px, spanning full width (fit to container width: use `font-size: 18.75vw` capped 270 px, lh 1).
- Legal row: © text left, "Privacy policy" centre-ish (starts in right column), "RU · EN · KA" right — all 23 `--line`. Footer links: `--line` → white + underline on hover.
- Mobile: tagline 24; two columns (nav | contacts + messengers) 18 px; wordmark 68; legal stacked 14.

## Done = 
- `npm run build` passes with no warnings from your files.
- Your sections match the screenshots at 1440 and 390 (check with a real browser/screenshot tool if you have one; also check 1024 and 375).
- No horizontal scroll at any width 320–1920.
- Report: what you built, anything you couldn't match, any change you need in shared files.
