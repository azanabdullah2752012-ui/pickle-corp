# DESIGN.md — Pickle Corp Design System & Tokens

## 1. Locked Palette (Non-negotiable Tokens)
```css
:root {
  --bg-cream:       #fcfbfa; /* Warm linen paper canvas */
  --bg-dark:        #141210; /* Deep carbon black ink — matches logo wordmark */
  --c1-espresso:    #582f0e; /* Deep tactile espresso */
  --c2-chestnut:    #7f4f24; /* Warm chestnut */
  --c3-wood:        #936639; /* Muted wood */
  --c5-tan:         #b6ad90; /* Tactile tan */
  --c6-sage:        #5f674e; /* Signature pickle sage green; AA-safe on aged ivory */
  --c9-deep-forest: #333d29; /* Dark forest panel base */
}
```

### Dark Mode Palette (`html[data-theme="dark"]`)
```css
html[data-theme="dark"] {
  --dm-deep:    #06181c; /* Deep showcase & footer canvas */
  --dm-abyss:   #092328; /* 60% dominant obsidian teal base */
  --dm-surface: #0d3336; /* Elevated card/spotlight surface */
  --dm-pine:    #12544F; /* 30% secondary pine teal (ticker, CTA, manifesto) */
  --dm-emerald: #2A835F; /* Hover & selection accent */
  --dm-mint:    #8BBB92; /* 10% primary CTAs, active indicators, eyebrows */
}
```

## 2. Semantic Roles
* Primary headings and logo text: `var(--bg-dark)` (`#141210`).
* Headline accent word: `var(--c6-sage)` (`#656d4a`).
* Primary button background: `var(--c1-espresso)` (`#582f0e`), hover `var(--c9-deep-forest)` (`#333d29`).
* Outline buttons: `border-color: var(--c1-espresso); color: var(--c1-espresso);`.
* Selection: `background: var(--c1-espresso); color: var(--bg-cream);` (on dark: `background: var(--c6-sage); color: var(--bg-dark);`).

## 3. Typography Stack
* **Display**: `Cabinet Grotesk` (weights 700, 800, 900) — bold, experimental, confident.
* **Body & UI**: `Plus Jakarta Sans` (weights 400, 500, 600, 700) — legible, warm neutral.
* **Editorial Italic**: `Instrument Serif` (italic 400) — thoughtful pulling quotes and philosophy.
* **Tracking Rule**: Standard natural tracking (`-0.04em` on oversized display, `0` on metadata and labels). Wide-cap uppercase text is strictly banned.

## 4. Motion Guidelines
* 60fps frame budget, GPU-accelerated transforms (`transform`, `opacity`).
* 2-second entrance curtain: lifts upward with `cubic-bezier(0.76, 0, 0.24, 1)`.
* Fully interruptible on click, `Escape`, `Space`, or `Enter`.
* All non-essential motion disabled under `@media (prefers-reduced-motion: reduce)`.

## 5. Design Read & Taste Dials
* **Design Read**: Unapologetic, architectural creative-technology collective pairing warm Aged Ivory / Dark Mocha materiality with 60fps scroll-scrubbed choreography.
* **Taste Dials**:
  * `DESIGN_VARIANCE: 7` (asymmetric editorial grids with `1px` section dividers)
  * `MOTION_INTENSITY: 9` (1:1 `--p` scroll-scrubbed 3D decks, orbital radar canvas, magnetic CTAs)
  * `VISUAL_DENSITY: 6` (generous breathing room, zero AI-slop blobs)

## 6. Typography Scale & Hierarchy
* **Display Hero (`h1`)**: `clamp(3.2rem, 7.2vw, 6.4rem)`, `Cabinet Grotesk` 900, line-height `0.94`, tracking `-0.04em`.
* **Section Heading (`h2`)**: `clamp(2.1rem, 4.4vw, 3.6rem)`, `Cabinet Grotesk` 800, line-height `1.04`, tracking `-0.03em`.
* **Card Title (`h3`)**: `1.15rem–1.4rem`, `Cabinet Grotesk` 800, line-height `1.2`.
* **Body (`p`)**: `0.95rem–1.05rem`, `Plus Jakarta Sans` 400–500, line-height `1.6`, max-width `65ch`.
* **Eyebrow / Metadata**: `0.72rem–0.8rem`, `Plus Jakarta Sans` 700, uppercase.

## 7. Accessibility, Keyboard Navigation & Contrast Math
* **Deterministic Contrast Math**: All foreground/background pairs verified at WCAG AA (`>= 4.5:1` for body text, `>= 3.0:1` for large headings and UI borders) using relative luminance $L = 0.2126R + 0.7152G + 0.0722B$ and contrast ratio $(L_1 + 0.05) / (L_2 + 0.05)$.
* **Keyboard Navigation**: Full `Tab` order across all links, buttons, tabs (`role="tab"`), accordions (`aria-expanded`), and `⌘K` / `Escape` Command Palette focus management with visible `:focus-visible` outlines.
* **Form Validation & API Key Masking**: Contact brief uses client-side checklist & `mailto:` composition with zero secrets or API keys stored or exposed in client code (any future keys must be masked as `redacted`).

## 8. Pre-Flight Proof, Root-Cause Verification & Agent Handoff
* **Pre-Flight Proof**: Verified `node --check script.js && node --check mobile.js` (exit `0`) and live browser checks at `1440×900`, `1280×720`, and `375×812`.
* **Root-Cause Verification**: All layout/scroll fixes verified via DOM bounding-box collision checks (`0` overlaps, `0` horizontal overflow).
* **Agent Handoff**: Keep Desktop (`index.html`, `style.css`, `script.js`) and Mobile (`mobile.html`, `mobile.css`, `mobile.js`) separated; preserve Dark Mocha (`html[data-theme="dark"]`) and Aged Ivory (`:root`) tokens.
* **Deterministic Mobile Behavior**: At `max-width: 768px`, enforce single-column vertical stacking, `overflow-x: clip` (zero horizontal overflow), minimum `44px × 44px` touch targets on all interactive controls, and deterministic `prefers-reduced-motion` fallbacks.

## 9. Deterministic Mobile Behavior
* **Deterministic Mobile Layout**: Breakpoints at `<= 768px` (routes to `mobile.html` + `mobile.css` + `mobile.js`), `>= 900px` (desktop), and `>= 1024px` (wide grid) with `overflow-x: clip`, `100%` fluid single-column/2x2 grids, and touch-safe `>= 44px` tap targets.

## 10. Visual Layering, Stacking Plan & Overlay Policy
* **Layer Scale**:
  * `z-base: 1–3` (page content, ambient canvases, watermarks)
  * `z-sticky: 20` (pinned `#work`, `#manifesto`, `#favour` stages)
  * `z-hud: 880` (`#telemetry-hud`)
  * `z-nav: 900` (`#nav` fixed header)
  * `z-beam: 950` (`#top-scroll-beam` & `body::after` grain)
  * `z-modal: 980` (`#cmd-palette` Command Palette & mobile drawer)
  * `z-fx: 9998` (`#cursor-reticle` & `.click-spark`)
* **Stacking Plan & Portal Policy**: Overlays (`#cmd-palette`, `#mobile-menu`) mount as direct children of `<body>` (`position: fixed; inset: 0`) so no parent `transform` or `overflow: hidden` clips them.
* **Layer Conflict Matrix**: Fixed `#nav` (`900`) sits above sticky sections (`20`) and below `#cmd-palette` (`980`); `#telemetry-hud` (`880`) stays anchored bottom-right away from `#nav`.

## 11. Modal & Overlay Viewport Contract
* **Viewport Contract**: `#cmd-palette` `.cmd-dialog` uses `width: min(540px, 92vw)` and `padding-top: min(16vh, 130px)`.
* **Internal Scroll & Scrollbar**: `.cmd-list` sets `max-height: 320px; overflow-y: auto; scrollbar-width: thin` with `::-webkit-scrollbar { width: 6px; }` (no heavy scrollbar) so long filtered lists scroll internally without overflowing `100vh`.
* **Focus Trap**: Opening `#cmd-palette` focuses `#cmd-input`, traps `Tab` cycling inside `.cmd-dialog`, and `Escape` restores focus to `#hud-cmd-btn`.
* **Viewport QA**: Verified `#cmd-palette` open/close (`Escape`, backdrop click) at `1440×900` with `0` clipping and `0` horizontal overflow.
