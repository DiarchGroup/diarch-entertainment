# Handoff: Diarch Entertainment Network — Marketing Site

## Overview
A single-page dark editorial marketing site for **Diarch**, an entertainment network based in Bihar, India (OTT streaming, music production, events, celebrity management, talent development). One continuous scroll: fixed nav → full-bleed hero → three "vision" statements → interactive "what we do" division list → showcase grid → talent grid → contact section with form → footer bar.

## About the Design Files
The files in this bundle are **design references created in HTML** — prototypes showing intended look and behavior, not production code to copy directly. The task is to **recreate these designs in the target codebase's existing environment** (React/Next.js, Vue, Astro, etc.) using its established patterns, component library, and styling approach. If no environment exists yet, pick the most appropriate framework (a static-friendly React/Next.js setup suits this page) and implement there.

`Diarch Site.dc.html` uses a proprietary streaming-component runtime (`<x-dc>`, `{{ }}` holes, a `Component extends DCLogic` class). **Do not port that runtime.** Read it as markup + styles + behavior spec: the template is the DOM, the logic class is the component state.

## Fidelity
**High-fidelity.** Colors, type, spacing, and motion are final and should be reproduced closely. Only the photography is placeholder (drag-and-drop slots) — swap in real assets.

## Design Tokens

### Colors
| Token | Value | Use |
|---|---|---|
| `--bg` | `#050505` | Page background |
| `--fg` | `#FFFFFF` | Primary text |
| `--accent` | `#FF3B30` | Rec dot, accent headline, labels, hover, focus |
| `--muted-1` | `rgba(255,255,255,.72)` | Nav links |
| `--muted-2` | `rgba(255,255,255,.66)` | Vision body copy |
| `--muted-3` | `rgba(255,255,255,.60)` | Secondary body copy |
| `--muted-4` | `rgba(255,255,255,.45)` | Mono section labels, form labels |
| `--muted-5` | `rgba(255,255,255,.34)` | Inactive division rows |
| `--rule` | `rgba(255,255,255,.12)` | Section divider borders |
| `--stroke` | `rgba(255,255,255,.22)` | Outlined numeral stroke |
| `--stroke-lg` | `rgba(255,255,255,.32)` | Outlined "TALK" stroke |
| `--field` | `rgba(255,255,255,.20)` | Input underline |
| `--btn` | `#F5F5F5` | Send button background |
| placeholder | `rgba(255,255,255,.42)` | Input placeholders |

### Typography
- **Display / headings:** Archivo (Google), weight 500 (700 for the DIARCH wordmark). Tight tracking: `-0.03em` to `-0.045em`, uppercase.
- **Body:** Questrial (Google), 400.
- **Labels / nav / mono:** Space Mono (Google), 400, letter-spacing `0.16em`–`0.24em`, uppercase.
- Google Fonts URL: `https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Questrial&family=Space+Mono:wght@400;700&display=swap`

Scale (all fluid via `clamp()`):
| Element | Size | line-height | tracking |
|---|---|---|---|
| Hero h1 | `clamp(56px,10.6vw,190px)` | .86 | -.035em |
| Vision numerals | `clamp(110px,13vw,220px)` | 1 | -.04em |
| Vision h2 | `clamp(40px,5.6vw,92px)` | 1 | -.035em |
| Vision body | `clamp(18px,1.5vw,26px)` | 1.55 | — |
| Showcase h2 | `clamp(44px,6.6vw,110px)` | .9 | -.04em |
| Division row title | `clamp(28px,3.4vw,56px)` | 1 | -.03em |
| Showcase card title (lg) | `clamp(28px,2.6vw,46px)` | — | -.03em |
| Showcase card title (sm) | `clamp(24px,2.1vw,38px)` | — | -.03em |
| Contact h2 | `clamp(64px,10vw,180px)` | .84 | -.045em |
| Talent card title | 22px | — | -.02em |
| Nav | 12px mono | — | .22em |
| Section label | 12px mono | — | .24em |
| Footer bar | 11px mono | — | .22em |

### Spacing
Page gutter `48px` left/right on every section. Section padding: hero `0 48px 56px` (min-height 100vh), vision `180px 48px 120px` with `180px` between rows, what-we-do `40px 48px 120px`, showcase `110px 48px 140px`, talent `110px 48px 130px`, contact `120px 48px 48px`. Grid gaps: 28px (cards), 60–80px (columns).

### Borders / radius / shadow
No border radius anywhere — every card, image, and button is a hard rectangle. Section separators: `1px solid rgba(255,255,255,.12)` top border. Only shadow in the design: `0 0 14px rgba(255,59,48,.8)` glow on the nav rec dot.

## Screens / Views
Single page, seven blocks.

### 1. Fixed header
- `position: fixed`, full width, z-index 50, padding `26px 48px`, `backdrop-filter: blur(6px)`, background `linear-gradient(180deg, rgba(5,5,5,.92), rgba(5,5,5,0))`.
- Left: 11px red dot (pulsing, glow) + wordmark **DIARCH** (Archivo 700, 19px, tracking .02em).
- Right: flex row, gap 44px — VISION / WHAT WE DO / SHOWCASE / TALENT / CONTACT. Anchor links to `#vision #what #showcase #talent #contact`. Hover: color `rgba(255,255,255,.72)` → `#fff`, transition .25s. `html { scroll-behavior: smooth }`.

### 2. Hero (`#top`)
- `min-height: 100vh`, content bottom-aligned, `overflow: hidden`.
- Full-bleed background photo (film camera, warm/dark) + two stacked scrims, both `pointer-events: none`:
  1. `radial-gradient(120% 90% at 62% 50%, rgba(120,40,10,.35), rgba(5,5,5,.86) 62%, #050505 100%)`
  2. `linear-gradient(180deg, rgba(5,5,5,.9) 0%, rgba(5,5,5,.15) 40%, rgba(5,5,5,.95) 100%)`
- Content stack (gap 64px, padding-top 170px):
  - Meta row (mono 13px, tracking .24em): left = pulsing 9px dot + "REC — BIHAR, INDIA", then "OTT · MUSIC · EVENTS · CELEBRITY MANAGEMENT" at 55% white; right, right-aligned = "EST. 2024" / "ENTERTAINMENT NETWORK".
  - h1, three block lines: "BUILDING" / "BIHAR'S" / "CULTURAL ECONOMY" — third line in `#FF3B30`.
  - Bottom row: paragraph (max-width 420px, 17px/1.6, 60% white) "An entertainment network financing, producing and distributing the stories of a region the industry keeps skipping."; right = "SCROLL" + a 1px × 52px track (`rgba(255,255,255,.18)`) with a red gradient bar animating top→bottom on loop.

### 3. Vision (`#vision`)
Three rows, each a 2-column grid `minmax(240px,0.85fr) minmax(0,1.5fr)`, gap 60px, **`align-items: baseline`** (critical — the outlined numeral and the heading must share a baseline).
- Left: outlined numeral 01 / 02 / 03 — `color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,.22)`.
- Right: h2 + paragraph (max-width 840px, gap 32px, `text-wrap: pretty`).

Copy:
1. **THE VISION** — "Diarch exists to prove that world-class entertainment doesn't need a metro zip code. We are building the infrastructure, the talent pipelines and the distribution muscle to put regional stories on national screens."
2. **THE AUDACITY** — "We treat culture as an economy. Every film financed, every artist signed and every festival staged is a deliberate investment into a creative ecosystem that has been overlooked for far too long."
3. **THE CRAFT** — "Streaming platforms, recording studios, live production and celebrity management — under one roof, one standard, zero compromise. We own the full stack of storytelling."

### 4. What we do (`#what`) — interactive
- Label row: "/ WHAT WE DO" (red) ←→ "05 DIVISIONS" (45% white), mono 12px, padding-bottom 70px.
- 2-column grid (1fr 1fr, gap 64px, `align-items: start`).
  - **Left:** five rows, each a grid `52px 1fr 40px`, padding `34px 0`, bottom border `1px solid rgba(255,255,255,.12)`, `cursor: pointer`. Columns: mono index (01–05), uppercase title, red ↗ arrow.
  - **Right:** a `4/5` aspect box (min-height 520px) holding all five images absolutely stacked; only the active one has `opacity: 1`.
- Divisions: 01 OTT Streaming · 02 Music Production · 03 Event Management · 04 Celebrity Management · 05 Talent Development.
- Active state (driven by `onMouseEnter`, default index **1** = Music Production): title `#fff` (inactive `rgba(255,255,255,.34)`), index `#FF3B30` (inactive `rgba(255,255,255,.34)`), arrow `opacity 1` (inactive 0), matching image `opacity 1` (others 0). Transitions: color .35s, opacity .35s (rows) / .55s ease (image crossfade).

### 5. Showcase (`#showcase`)
- Header row: h2 "THE SHOWCASE" ←→ paragraph (max-width 400px, 19px/1.6) "A glimpse into the productions, releases and spectacles shaping our catalogue."
- Grid: `minmax(0,1.15fr) minmax(0,1fr)`, `grid-auto-rows: 300px`, gap 28px. Card 1 spans 2 rows (600px tall); cards 2 and 3 stack in the right column.
- Each card: image + bottom scrim (`linear-gradient(180deg, transparent 40–45%, rgba(5,5,5,.85))`, `pointer-events:none`) + caption block positioned bottom-left (36px on the large card, 32px on the small ones): red mono eyebrow above an uppercase Archivo title.
  - EVENTS · 2025 → **PATNA LIVE NIGHTS**
  - MUSIC · ONGOING → **STUDIO SESSIONS**
  - OTT · IN POST → **UNTITLED FEATURE**

### 6. Talent (`#talent`)
- Label row: "/ TALENT" ←→ "ROSTER — OPEN".
- `repeat(auto-fit, minmax(260px,1fr))`, gap 28px. Each card: `3/4` portrait image, then title (Archivo 500, 22px, uppercase) and mono 11px category at 45% white.
- Cards: Playback Artists / MUSIC · Screen Actors / FILM · OTT · Directors / PRODUCTION · Digital Creators / SOCIAL.

### 7. Contact (`#contact`) + footer bar
- Grid `repeat(auto-fit, minmax(380px,1fr))`, gap 80px, `align-items: start`.
- **Left:** red mono "/ GET IN TOUCH"; h2 with "LET'S" solid white and "TALK" outlined (`color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,.32)`); mailto link `hello@diarch.network` shown as "HELLO@DIARCH.NETWORK ↗", mono `clamp(14px,1.5vw,22px)`, padding-bottom 18px, bottom border 30% white; hover turns text and border red.
- **Right:** form, gap 44px. Each field = mono 12px label + underline input (transparent bg, no border except `1px` bottom `rgba(255,255,255,.2)`, Questrial 22px, padding `6px 0 20px`, no outline; focus border `#FF3B30`, .3s). Fields: NAME (`Your name`), EMAIL (`you@company.com`, type=email), MESSAGE (textarea rows=4, `Tell us about your project`, `resize: none`).
- Submit button: full width, `#F5F5F5` bg / `#050505` text, mono 14px tracking .24em, padding `30px 40px`, label "SEND MESSAGE ↗". Hover → red bg, white text. On submit: `preventDefault()`, label switches to "MESSAGE SENT". **Wire this to a real endpoint** (with validation, error and loading states — the prototype has none).
- Footer bar: top border `1px rgba(255,255,255,.12)`, padding-top 32px, mono 11px at 40% white, three items spread apart: "© 2026 DIARCH ENTERTAINMENT NETWORK" · "PATNA · BIHAR · INDIA" · "INSTAGRAM · YOUTUBE · LINKEDIN" (make these real links).

## Interactions & Behavior

### Scroll reveal
Elements marked `data-reveal` start at `opacity: 0` and animate once when they enter the viewport. An IntersectionObserver (`threshold: 0.12`, `rootMargin: "0px 0px -8% 0px"`) adds `data-revealed`; the CSS does the rest — keep the visible state CSS-driven so re-renders can't strand an element invisible.

| Variant | Keyframes | Duration / easing |
|---|---|---|
| default (`dc-rise`) | `translateY(46px)` + fade → none | 800ms `cubic-bezier(.16,.84,.3,1)` |
| `data-anim="wipe"` (`dc-wipe`) | `clip-path: inset(0 0 100% 0)` + fade → `inset(0)` | 900ms same easing |
| `data-anim="num"` (`dc-num`) | `translateY(70px) scale(.92)` + fade, text-stroke red `rgba(255,59,48,.55)` → white `rgba(255,255,255,.22)` at 100% | 1200ms same easing |

Stagger via `data-delay` (ms): hero lines 120 / 260 / 400, hero bottom row 560, vision numeral 60, vision heading 120, vision paragraph 220, division image 140, showcase small cards 160, form 140, "TALK" 180.

In a framework, this is one `useReveal()` hook or a small `<Reveal delay anim>` wrapper — or swap in Framer Motion (`whileInView` + `viewport={{ once: true }}`) / GSAP ScrollTrigger with the same values.

### Looping motion
- `dc-pulse` — 2.4s (nav dot) and 1.6s (hero rec dot) `ease-in-out infinite`: opacity 1→.35→1, scale 1→.82→1.
- `dc-scroll-dot` — 1.9s `ease-in-out infinite`, `translateY(-100%) → translateY(100%)` on the red gradient bar in the scroll indicator.

### Hover / focus
Nav links → white. Division rows → active state (above). Mail link → red text + red border. Send button → red bg / white text. Inputs → red underline on focus. Generic `a:hover` → `#FF3B30`. Selection: red bg, white text.

### Accessibility & responsive
- `@media (prefers-reduced-motion: reduce)`: all animation off, `[data-reveal] { opacity: 1 }`.
- The prototype is desktop-first (built at ~1440–1920px). Type already scales via `clamp()`; **you must still add breakpoints**: collapse the vision rows, the what-we-do split, and the showcase grid to single column under ~900px, reduce the 48px gutter to ~24px on mobile, and replace the nav with a menu — none of that exists in the prototype.
- Division switching is hover-only today; add tap/focus activation for touch and keyboard, and make rows real focusable controls.

## State Management
Minimal:
- `activeDivision: number` — default `1`; set on row `mouseenter` (add `focus`/`click` for touch/keyboard). Drives row colors, arrow opacity, and image crossfade.
- `sent: boolean` — false → true on form submit; drives button label. Replace with proper `idle | submitting | success | error` plus field state and validation.
- Reveal state lives in the DOM (`data-revealed`), not app state.
- No data fetching; all content is static and can live in a CMS or a local content module.

## Assets
No production imagery is included. Every photo is a placeholder slot (`image-slot.js`, a drag-and-drop web component used only in the prototype — do **not** ship it). Replace each with a real `<img>` / optimized image component:

| Slot id | Where | Intended photo |
|---|---|---|
| `hero-bg` | Hero background | Dark, warm-lit film camera close-up |
| `div-01`…`div-05` | What we do | One per division: OTT still, studio mic, live event, celebrity/red carpet, workshop |
| `show-1` | Showcase large | Live event stage lighting |
| `show-2` | Showcase | Studio microphone (B&W) |
| `show-3` | Showcase | OTT film still |
| `talent-1`…`talent-4` | Talent | 3:4 portraits |

Fonts are Google-hosted (Archivo, Questrial, Space Mono) — self-host for production. Arrows are the plain glyphs ↗; swap for icons if the codebase has an icon set.

## Files
- `Diarch Site.dc.html` — the full design (markup, inline styles, animation CSS in `<helmet>`, behavior in the `Component` class at the bottom).
- `image-slot.js` — prototype-only placeholder component; reference for slot positions, not for shipping.
