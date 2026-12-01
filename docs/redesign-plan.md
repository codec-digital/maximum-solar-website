# Maximum Solar: Soft Redesign Plan

_Drafted 2026-12-01 · branch `design/commercial-solar-refresh`_

> **Progress (2026-12-01):** stages 1–6 implemented across every route (home, residential, commercial, both templates, maintenance, enquiry, about, blog, privacy, calculator). Shared building blocks live in `src/lib/components/site/` and `src/lib/forms/`. Nothing committed yet; outstanding review items are tracked in the hand-off message.
>
> **Status (2026-12-01):** the direction has been refined and signed off on the `/design-test` page. **Section 6 (Final design system) is the source of truth.** Where sections 3.x differ from it (sheen, 3D buttons, gold borders, gold eyebrow pills), section 6 wins; sections 1–3 are kept as the original audit and reasoning.

**Goal:** keep the brand (gold `#FFC640`, black/white, Anton headings, Open Sans body) but replace the Squarespace-template feel with a modern, darker, rounded look and a more premium gold.

---

## 1. Audit: where the site is now

### Design system (there isn't one yet)
| Finding | Evidence | Impact |
|---|---|---|
| Brand gold is hard-coded, not tokenised | `#FFC640` appears **360×** across `.svelte` files; a second gold `#FFD700` appears 6× | Gradients and depth would have to be added by hand in hundreds of places. Tokens come first. |
| shadcn theme tokens are unused defaults | `app.css` `:root` is still the stock neutral palette, so `--primary` is near-black, not gold | shadcn components (Button, Card, Accordion) don't look like the brand, so pages restyle them inline |
| Border radius is all over the place | `rounded-full` 196, `-xl` 67, `-2xl` 27, `-lg` 22, `-3xl` 12, `-md` 11, plus `-sm`, `-xs`, `rounded`, `rounded-none` | This is the inconsistency you flagged. Testimonial cards are `rounded-none`, the "pill" nav and its mega-menu cards are **square**, and the shadcn Button is `rounded-md` while hand-written buttons are `rounded-full` |
| Two grey scales mixed | ~150 `zinc-*` uses and ~150 `gray-*` uses (gray has a blue tint, zinc is neutral) | Dark surfaces don't quite match from section to section |
| **Open Sans is never loaded** | `app.css` imports only Anton; `--font-sans: 'Open sans'` falls back to the system font | Body text renders in Arial/Helvetica/San Francisco depending on device. Fixing this is part of "keeping the fonts" |
| Ad-hoc shadows | `shadow-sm/lg/2xl/xs/md/xl` with no shared depth system | There's no consistent "elevated" look |

### Layout and template patterns
- **Squarespace stacking:** most sections are a centred `text-7xl` Anton heading, a paragraph, then a block of content. Every section has the same weight, so nothing stands out.
- **Home hero:** static `hero.jpg` at 60% opacity, a lot of top padding (`pt-96`), and a weak bottom gradient.
- **Home video section:** `promo-video.mov` is **46 MB**, is served with `type="video/mp4"`, and includes `console.log` debug calls.
- **Logo:** `logo-black.png` is `absolute h-36` and hangs over the hero. That works on the hero but floats awkwardly on content pages.
- **Duplicate `id="about"`:** 3× on the homepage (Video, Mission, Installations) and 2–3× on several other pages. Anchor scrolling jumps to the first match only.
- **`handleAnchorClick`** is copy-pasted in 6 files.
- **Large one-off pages:** `maintenance-plans` (878 lines), `system-inspections` (757), `home-maintenance` (633), `residential-solar` (461) and `careers`/`contact` (~400 each) are hand-built. `ServicePage.svelte` and `LocationPage.svelte` are good templates to standardise on.
- **One-off colours:** `bg-[#236EA4]` (blue) on residential, `amber-950`/`amber-900`. These need a decision: keep or bring into the palette.
- **Uncommitted work:** `commercial-solar/+page.svelte` has 329 lines of uncommitted changes (trust points, steps with drone videos, installer points). It already follows the `ServicePage` hero pattern, so it's a good first page to restyle.

---

## 2. Mobbin references

| Pattern | Reference | What to take from it |
|---|---|---|
| Floating rounded nav pill | [Modal](https://mobbin.com/screens/fa75138f-7ba1-4f9e-a5a0-d1c150ffe76e), [Artlist](https://mobbin.com/screens/ea5aee09-049c-49bf-a258-c1cd781afc58), [Posh](https://mobbin.com/screens/37708314-1f55-43a5-8c1c-e7f1d93c3be0) | Fully rounded translucent dark bar (`bg-black/60` + blur + hairline border). Artlist pairs a dark nav with a **gold-gradient CTA pill** on the right, which is close to what we want |
| Dark hero with a premium CTA | [Graphite](https://mobbin.com/screens/b2c0cbe1-9772-446d-9f79-f613be2529c7), [Resend](https://mobbin.com/screens/72bd36ac-0d76-4f93-b5a2-1a73afb92d92), [Partiful](https://mobbin.com/screens/10a6e21a-63a1-4e2d-a5ab-1658d5815ab4) | Left-aligned headline over a dark, softly lit background. The primary button has an inner highlight and a coloured glow underneath |
| Rounded video inside a dark frame | [Square](https://mobbin.com/sites/sections/f3b33314-0ee1-476c-b4b8-f1e5d5d0f2a0), [Titan](https://mobbin.com/sites/sections/620ed8ea-b304-4370-b183-b5bf23203bb3) | Video in a large-radius container rather than edge to edge. Good for the promo-video section |
| Glass/elevated dark cards | [Framer](https://mobbin.com/sites/sections/a25cfedf-a4f2-4cc4-9035-09081a208557), [Twingate stats](https://mobbin.com/sites/sections/02e9e36f-4266-4081-8cb6-e4e4d69ed31e), [Monologue stats](https://mobbin.com/sites/sections/d5ba1cfe-7339-4d81-8531-ffdfa1d8c3af) | `white/5` fill, `white/10` border, large radius, faint top highlight. A gold icon chip would replace their blue/purple ones |
| Dark testimonials | [Resend](https://mobbin.com/sites/sections/6816f453-36bd-491c-be10-367d2d057c20), [Glide](https://mobbin.com/sites/sections/555819a0-12e3-460d-92c7-e1e9ee320b03), [Chronicle](https://mobbin.com/sites/sections/24f9fce7-9a19-4dab-87c2-68593348c45c), [Framer masonry](https://mobbin.com/sites/sections/b6b31012-bb6b-4b3d-8016-efc66b42a87a) | Replaces the flat yellow square cards. Dark rounded cards with gold stars, plus an auto-scrolling marquee or masonry layout that fades out at the edges |
| Service rows | [Instrument](https://mobbin.com/sites/sections/d0850530-6f9d-4590-83bc-baa018680be2), [Koto](https://mobbin.com/sites/sections/968754c4-c525-4315-a823-07721be58b1b) | Big Anton label on the left, copy and service list on the right, hairline dividers. A cleaner way to show Residential / Commercial / Maintenance |
| Stats band | [Twingate](https://mobbin.com/sites/sections/02e9e36f-4266-4081-8cb6-e4e4d69ed31e) | Big numbers in rounded dark cards: "13+ years", "100% Tasmanian", "10-yr warranty" (already in your commercial-page `trustPoints`) |
| Pre-footer CTA band | [The Leap](https://mobbin.com/sites/sections/5a5e734d-0b06-4545-8131-5e421c4560be), [OpenTable](https://mobbin.com/sites/sections/d4302d2c-e0d9-4848-8b2b-87c7d1fe056f) | One strong full-width rounded CTA panel before the footer. Ours would be a dark panel with a gold radial glow and the phone number |

---

## 3. Design direction

### 3.1 Tokens (all in `app.css`)
```css
:root {
  /* Brand */
  --gold-50:  #FFF8E6;
  --gold-300: #FFD976;
  --gold-400: #FFC640;   /* brand, unchanged */
  --gold-500: #F2A91A;
  --gold-600: #D98E0B;
  --ink-950:  #0A0A0B;   /* page background, a touch softer than pure black */
  --ink-900:  #121214;   /* raised section */
  --ink-800:  #1C1C1F;   /* card */
  --ink-700:  #2A2A2E;   /* border / input */

  /* Radius scale: four steps only */
  --radius-control: 9999px; /* buttons, inputs, chips, nav */
  --radius-card:    1.5rem; /* cards, images, video, menus (24px) */
  --radius-panel:   2rem;   /* large feature panels, CTA band (32px) */
  --radius-inner:   1rem;   /* things nested inside cards (16px) */
}
```
- Map shadcn tokens to the brand: `--primary` → gold, `--background` → ink-950, `--card` → ink-800, `--ring` → gold. Shadcn components then pick up the brand automatically.
- Standardise on **zinc only** (neutral) and remove `gray-*`.
- Load Open Sans properly (Google Fonts or `@fontsource`).

### 3.2 The premium gold system _(superseded by §6.2)_
Three reusable utilities (Tailwind v4 `@utility`) replace the 360 inline hex values:

1. **`btn-gold`** (primary CTA):
   - vertical gradient `gold-300 → gold-400 → gold-500`
   - 1px inner top highlight: `inset 0 1px 0 rgb(255 255 255 / .5)`
   - inner bottom shade: `inset 0 -2px 0 rgb(0 0 0 / .12)`
   - soft warm glow: `0 8px 24px -6px rgb(255 198 64 / .45)`
   - hover: glow grows, a light sheen sweeps across, and the button lifts 1px
   - pressed: inset deepens and the glow shrinks
2. **`text-gold`**: gradient-clipped text for accent words such as "Save the Change.", with a flat-colour fallback.
3. **`ring-gold` / `glow-gold`**: gradient border (mask technique) and a radial glow behind featured cards, icons and the stats band.

Secondary button: `btn-ghost`, a translucent dark pill with a hairline white border that picks up a gold border on hover.

Icon chips: small rounded squares with a gold gradient fill and a dark icon, replacing flat `bg-[#FFC640]` circles.

### 3.3 Surfaces and rhythm
- **Default is dark:** `ink-950`, with sections alternating against `ink-900` for depth instead of hard black/white flips.
- **Light sections are used deliberately**, where they help readability or give a break:
  - Installations/partner logos
  - long-form content (blog posts, privacy policy, FAQ answers)
  - possibly one feature band per long page

  Light sections use a warm off-white (`#FAFAF7`) and **round into the dark sections around them** (top radius `--radius-panel`) so the switch looks designed rather than abrupt.
- Subtle texture on dark: a faint radial gold glow behind key sections, and optional grain or a dotted grid (Graphite/Stitch style) kept very low contrast.
- Smaller headings: the `text-7xl` used everywhere drops to a real scale (H1 ~72px, H2 ~48px, H3 ~28px). Eyebrow labels (small caps in gold, already used on Service/Location pages) mark section starts.

### 3.4 Navigation
- Keep the floating centre-pill concept, but **actually round it**: `rounded-full` collapsed and `rounded-[--radius-card]` while the mega-menu is open.
- Make the bar translucent (`bg-ink-950/70 backdrop-blur-xl ring-1 ring-white/10`) and show it on scroll.
- Round the mega-menu image cards and add a gold hover ring.
- Bring the logo into the bar (left) instead of the hanging absolute logo, and put a `btn-gold` "Free Quote" plus the phone number on the right (Artlist pattern).
  - **This is a brand decision for you:** the large hanging logo is distinctive.
- Mobile: rounded sheet, larger tap targets, and a gold quote button pinned to the bottom of the sheet.

### 3.5 Home page, section by section
1. **Hero: background video**
   - full-bleed, muted, looping, `playsinline` autoplay
   - `poster` image for first paint
   - static image on `prefers-reduced-motion` and on save-data
   - bottom gradient fading into ink-950
   - left-aligned headline, `btn-gold` + `btn-ghost`
   - trust row underneath: Google rating, "13+ years", "100% Tasmanian"
2. **Stats / trust band:** rounded dark stat cards (Twingate pattern).
3. **Services split:** two large rounded image cards (Residential / Commercial) with gradient overlay and arrow CTA, then a smaller row for Maintenance, Battery, EV and Off-grid.
4. **Promo video:** inside a rounded `--radius-panel` frame with a gold glow behind it. Click-to-play with a custom gold play button, compressed MP4 + WebM.
5. **Mission:** two-column layout with a rounded image and the founders' story, with the quote set larger.
6. **Installations / partner logos:** the light section, rounded into the dark around it.
7. **Testimonials:** dark rounded cards with gold stars, in a marquee or masonry layout (replaces the yellow square carousel).
8. **Tindo / Why Solar:** restyled with the card system.
9. **Pre-footer CTA band**, then the **footer**: rounded top, tidier columns, newsletter input as a pill.

### 3.6 Motion (light touch) _(superseded by §6.6)_
- Fade/slide-up on scroll into view (IntersectionObserver plus a small Svelte action, no new library)
- Image zoom on card hover
- Gold button sheen

All of it respects `prefers-reduced-motion`.

---

## 4. Execution plan (recommended: staged)

**Recommendation: staged.** A single pass across ~30 routes would create a huge, hard-to-review diff, and the site is live. Stage 1 delivers most of the visible change cheaply because it fixes the system rather than individual pages.

| Stage | Scope | Outcome | Size |
|---|---|---|---|
| **0. Housekeeping** | Commit or park the in-progress commercial-solar work. Load Open Sans. Fix duplicate `id="about"` and extract `handleAnchorClick` into one util. Remove `console.log`s. | Clean baseline | S |
| **1. Foundation** | **Promote the `/design-test` system site-wide:** move the `--ds-*` tokens to `:root`, load `ds.css` globally, expose Tailwind tokens (`gold-*`, `ink-*`, `paper`, `rounded-inner/card/panel`, `bg-gold-gradient`, `shadow-glow-gold`), load Open Sans, map shadcn tokens to the brand. Restyle the shadcn `Button`, `Card`, `Input`, `Accordion`, `Dialog`, `Sheet`. Codemod: `#FFC640` → `gold-400`, solid gold fills → `bg-gold-gradient`, gold hover tints → `hover:shadow-glow-gold`, `#FFD700` → gold, `gray-*` → `zinc-*`, `rounded-*` → the 4-step scale. | Whole site immediately consistent: radii fixed, gold upgraded everywhere | M |
| **2. Shell** | Replace `Navigation.svelte`/`Footer.svelte` with `DsNav`/`DsFooter` (wire the footer newsletter to `MailingList`), remove the `(lab)` special case from the root layout, pre-footer CTA band, `Section`/`Eyebrow`/`StatCard`/`FeatureCard` components | Every page gets the new frame | M |
| **3. Home page** | Video hero, stats band, services split, promo video frame, testimonials, light Installations section, motion | Flagship page done; this is the moment to review the direction | L |
| **4. Templates** | `ServicePage.svelte`, `LocationPage.svelte`, commercial-solar, residential-solar. Covers ~15 routes (all service, location and SEO pages) | Most of the page count | M |
| **5. Bespoke pages** | maintenance-plans, system-inspections, home-maintenance, the-process, financial-incentives, careers, contact, EOI, FAQ. Move them onto the shared components where possible, which should also shrink the 600–900-line files | Remaining pages | L |
| **6. Blog, calculator, polish** | Blog index/post (light reading theme), calculator steps, ContactDialog, a11y contrast pass, Lighthouse/CWV check (video weight), cross-browser and mobile QA | Ship | M |

Each stage gets its own commit (or PR) on this branch so you can review visually before the next one starts.

### Video hero: technical notes
- Encode from the source footage to **1080p H.264 MP4 (~3–5 MB, 10–15 s loop, no audio) + WebM/AV1**, plus a 720p variant for mobile via `<source media>`.
- Use `ffmpeg` locally. The `video-originals/` `.mov` files (280–445 MB) show this pipeline is already in use for the commercial clips.
- `preload="metadata"`, poster as the LCP image, and only autoplay once the poster has painted.
- Re-encode `promo-video.mov` (46 MB) to MP4 at the same time.

---

## 5. Decisions (2026-12-01)
- **Hero footage:** the Collins St Hobart CBD drone clip (`static/videos/commercial-collins-st-hobart.mp4`, currently on the "Detailed Analysis" card of `/commercial-solar`). It will be re-encoded from `video-originals/Collins St Hobart CBD.mov` into a short muted hero loop with a poster image.
- **Logo:** the large hanging logo stays on the homepage hero only. Every other page uses a compact logo inside the nav pill.
- **Residential blue `#236EA4`:** dropped. The palette is gold, ink and off-white only.
- **Execution:** stages 0–3 run in one go (housekeeping → foundation → shell → home page), then **pause for review** before stages 4–6.

### Still open
- **Light sections:** proposed as partner logos, blog posts, the privacy policy and FAQ. This can be confirmed at the review.

---

## 6. Final design system (signed off on `/design-test`, 2026-12-01)

The reference implementation lives in `src/lib/design-system/` (`ds.css`, `reveal.ts`, `DsNav.svelte`, `DsFooter.svelte`) and is demonstrated at `/design-test` (noindex, not in the sitemap). Everything below was reviewed there.

### 6.1 Principles
- **Flat, never 3D.** No sheen, no inner highlights, no bevels, no lift or scale on hover.
- **Glow on hover only.** Every interactive element is flat at rest; the only hover effect is a soft gold glow (`0 0 28px -4px rgb(255 198 64 / .55)` on gold, softer on ghost/ink/cards).
- **Gold is for actions.** Buttons, card arrows, card icon tiles, the hero headline accent, stat numbers and star ratings. Decoration (eyebrows, menu icons, accordions) stays neutral.
- **Borderless.** Ghost buttons, cards and accordion rows have no outline. Hairlines are kept only where something floats over imagery (glass nav, glass quote card, hero caption chip) and on form fields, which need a visible edge.

### 6.2 Gold
- **Gradient:** `linear-gradient(110deg, #FFD25A 0%, #FFC640 50%, #F5B428 100%)`. It runs **across** the element, never top to bottom (vertical light-to-dark reads as lighting/depth), and stays close to brand `#FFC640`.
- **Used as the default fill** for gold buttons (`ds-btn-gold`), round card arrows (`ds-arrow`) and card icon tiles (`ds-chip-gold`).
- **Gradient text** (`ds-text-gold`) for accent words such as "Save the Change.", with a flat `#FFC640` fallback.
- Scale: `gold-50 #FFF8E6`, `100 #FFEDC2`, `200 #FFE39A`, `300 #FFD976`, **`400 #FFC640` (brand)**, `500 #F2A91A`, `600 #D98E0B`, `700 #A86A06`.

### 6.3 Neutrals and surfaces
- Ink scale: `950 #0A0A0B` (page), `900 #111113` (raised section), `850 #161618` (card), `800 #1C1C1F`, `700 #2A2A2E`, `600 #3A3A3F`. Zinc for text greys; no `gray-*`.
- Paper: `#F7F6F2` / `#EEECE6` for light panels (`ds-light`), inset with the panel radius.
- **Cards** (`ds-card`): flat `ink-850`, no border, soft drop shadow; `ds-card-hover` adds the gold glow on hover.
- **Glass** (`ds-glass`): translucent ink + blur + hairline, for anything floating over imagery.
- Radius scale: `inner 1rem`, `card 1.5rem`, `panel 2rem`, `control 9999px` (buttons, inputs, chips, nav).

### 6.4 Components
| Component | Spec |
|---|---|
| Gold button (`ds-btn-gold`) | Pill, gold gradient, dark text `#1F1400`; glow on hover/focus |
| Ghost button (`ds-btn-ghost`) | Borderless frosted pill (`white/9` + blur); lightens to `white/13` and glows on hover |
| Ink button (`ds-btn-ink`) | For light sections; `ink-950`, glow on hover |
| Card arrow (`ds-arrow`) | Round, gold gradient; glows when its card (`.group`) is hovered |
| Icon tile (`ds-chip`) | Neutral `white/6` tile, light grey icon. **On content cards:** `ds-chip-gold` (gradient fill, dark icon). **In menus/links:** `ds-chip-hover` turns the icon gold when its row is hovered |
| Eyebrow (`ds-eyebrow`) | No pill. Small tracked caps (`0.2em`) in `white/70`, led by a 24px gold hairline. `ds-eyebrow-dark` on light panels |
| Accordion (`ds-accordion`) | Separate borderless rounded rows; open row lifts one shade (`ink-850 → ink-800`). Icon: neutral round tile with `+` that rotates to `×`, brightening on hover/open |
| Inputs (`ds-input`) | Pill on `ink-800` with a faint hairline; gold focus ring. Textareas use the card radius |
| Nav (`DsNav`) | Floating glass pill. Homepage: big hanging logo, nav expands with the **lion mark only** (no wording) after scrolling. Mega-menus: rounded image cards + icon lists |

### 6.5 Homepage hero
- Collins St drone footage, landscape and portrait encodes, poster underneath, pause control, no autoplay on reduced motion/save-data.
- No decorative glow on the hero.
- Height `min-h-[86svh]`, content anchored to the bottom, top padding `pt-36`, stat cards overlapping the hero by `5rem`.

### 6.6 Motion
- **One entrance: blur-fade** (same values as haru-veil's BlurFade): 8px blur, 10px drop, 550ms ease-out, starts 64px into the viewport, 70ms stagger within a group (capped at 8 items), 120ms between a heading and the body after it. Implemented by the `reveal` action in `reveal.ts`.
- Hover transitions 0.3s on `cubic-bezier(.22,1,.36,1)`. Image zoom on card hover. Testimonial marquee pauses on hover.
- Everything respects `prefers-reduced-motion`; content is visible without JS.

### 6.7 Decisions still open
- Commit or set aside the in-progress `commercial-solar` edits.
- Light sections: proposed as partner logos, blog, privacy policy and FAQ.
- Keep `/design-test` after launch as an unlisted style reference, or delete it.
- Review cadence: one commit per stage on this branch, or a PR per stage. (No commits until further notice.)

