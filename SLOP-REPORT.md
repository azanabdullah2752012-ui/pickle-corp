# Slop Report — Pickle Corp

> Evaluated: 2026-12-19
> Status: baseline audit with remediation applied below
> Target: local `index.html` and `mobile.html`
> Evidence channels: code / live local render / desktop and mobile screenshots — unverifiable: exhaustive control-click matrix and full WCAG contrast scan
> Brief provided: yes — independent creative technology collective with an unapologetic editorial/architectural direction
> Evaluator: slop-eval v1.1.0
> Framework: [pols.dev anti-slop design law](https://pols.dev/slop.md)

## Summary

| Metric | Value |
|--------|-------|
| **Slop Index** | **14.20/100** |
| Overall score | 85.80/100 (compounding layout cap applied) |
| Grade | A — Premium |
| Tells detected | 7 (0 critical, 3 major, 4 minor) |
| Signature (Axis 7) | 79/100 |
| Absolute rules | 5 pass · 0 fail · 1 unverifiable |

Pickle Corp is materially above the generic landing-page baseline. The custom architectural canvas, strong display type, real project specificity, and authored motion carry the experience. The main weakness is repetition: several sections reuse the same eyebrow→heading treatment, card/list rhythm, and filled-plus-outline CTA pattern, which makes the long page feel more systemized than necessary.

## Scorecard

| # | Axis | Weight | Score | Tells (crit/maj/min) |
|---|------|--------|-------|----------------------|
| 1 | Color & Light | 2x | 100/100 | 0/0/0 |
| 2 | Typography & Copy | 2x | 95/100 | 0/0/1 |
| 3 | Components & Ornament | 1x | 95/100 | 0/0/1 |
| 4 | Layout & Composition | 2x | 40/100 (compounding cap) | 0/3/0 |
| 5 | Motion & Interaction | 1x | 85/100 | 0/0/3 |
| 6 | Execution & Craft | 2x | 100/100 | 0/0/0 |
| 7 | Signature & Uniqueness | 3x | 79/100 | — |
| 8 | Cohesion | 2x | 100/100 | — |

## Section Ledger

| Section | Verdict | Tells | Top findings | Action |
|---------|---------|-------|--------------|--------|
| Hero | CLEAN | 0 | — | Preserve the canvas artifact and fold ownership |
| Services | SUSPICIOUS | 2 | L5, L21 | Break the repeated list rhythm once |
| Work / systems | CLEAN | 1 | M4 | Keep the interaction, reduce generic hover treatment |
| Favour system | SUSPICIOUS | 1 | L5 | Give this section a different heading composition |
| CTA / contact | INFLATED | 3 | L5, L13, M5 | Make the closer more specific and less preset |
| Footer | CLEAN | 0 | — | Ship as-is |

**Section summary:** 3 CLEAN · 2 SUSPICIOUS · 1 INFLATED · 0 CRITICAL

## Detected tells

| ID | Tell | Sev | Section | Evidence |
|----|------|-----|---------|----------|
| L5 | Kicker + serif-H2 section head | major | Multiple sections | Repeated eyebrow/heading openings, e.g. `index.html:1225-1227`, with the same pattern used throughout the page |
| L13 | Filled + outlined button pair | major | Hero / CTA | `index.html:237-244` and `index.html:1295-1317` repeat solid primary beside outlined secondary |
| L21 | Repeated section template | major | Services | Three near-identical service rows use the same number/title/description/tag skeleton at `index.html:321-389` |
| W1 | Em dashes as AI voice | minor | Copy | Eight em-dash occurrences in `index.html` copy |
| K13 | Hairline light border on every box | minor | Global UI | Repeated low-opacity border treatment across cards/controls in `style.css` |
| M2 | Hover boop | minor | Global UI | CTA arrow movement on hover at `style.css:446` |
| M5 | Sun-and-moon theme toggle | minor | Navigation | Theme toggle uses stock sun/moon icon behavior at `index.html:133-149` |

## Excluded tells

| ID | Tell | Exclusion reason |
|----|------|------------------|
| C7 | Cream/beige editorial default | `// DESIGN DECISION: DESIGN.md explicitly defines a warm linen / aged-ivory paper canvas for the brand` |
| K1 | Icon-pack icons everywhere | `// PREMIUM PAIR: the visible service and project marks are bespoke SVG/canvas geometry, not a library icon grid` |

## Absolute rules

| # | Rule | Status | Evidence |
|---|------|--------|----------|
| 1 | Content visible by default | pass | `.reveal` starts at `opacity: 1` in `style.css:731-734`; reduced-motion fallback also exists |
| 2 | Clear the cut | pass | Desktop and mobile screenshots showed no obvious clipped text or controls |
| 3 | Parallel alignment | pass | No pricing/comparison columns; sampled CTA and service layouts align |
| 4 | Real centering | pass | Hero stamp, canvas focal geometry, and visible controls are centered/aligned in render |
| 5 | Legible contrast | pass | Desktop screenshot was legible in the sampled light/dark surfaces; exhaustive contrast scan not run |
| 6 | Controls work | unverifiable | Handlers exist for tabs, accordions, theme, copy, and command palette, but a full click matrix was not completed in this pass |

## Signature assessment (Axis 7)

| # | Element | Score | Justification |
|---|---------|-------|---------------|
| S1 | Signature artifact | 100 | Hero canvas builds a brand-specific architectural/octohedral scene |
| S2 | Atmosphere | 50 | Strong hero atmosphere, but later sections are comparatively flatter |
| S3 | Layered depth | 100 | Copy, canvas geometry, ambient marks, and sticky layers overlap convincingly |
| S4 | Character display face | 100 | Cabinet Grotesk gives the page a clear display voice |
| S5 | Bespoke silhouette | 50 | Custom geometry exists, but most UI surfaces remain conventional rectangles/pills |
| S6 | Treated nav | 50 | Contained, branded nav with theme control, but still structurally familiar |
| S7 | Real specificity | 100 | Named team, real contact paths, and four named project links make the offer specific |

## Cohesion assessment (Axis 8)

| # | Check | Score | Justification |
|---|-------|-------|---------------|
| H1 | One palette | 100 | Espresso, sage, tan, and cream are held consistently |
| H2 | One type voice | 100 | Cabinet Grotesk, Plus Jakarta Sans, and Instrument Serif have stable roles |
| H3 | One system | 100 | Repeated arrows, rules, geometry, motion curves, and spacing create a coherent system |
| H4 | Composed from the brief | 100 | The sections directly express favour-based creative engineering rather than generic SaaS claims |

## Prioritized fixes

### 1. Break the repeated section rhythm

**Evidence:** L5 and L21 · **Impact:** Axis 4, estimated +15–25; improves signature/cohesion perception

**Do:** Replace two or three eyebrow→heading→body openings with content-led compositions: a full-bleed statement, a diagram-led section, or a single oversized project artifact. Keep the system, but vary the composition when the content changes.

### 2. Give the CTA a proprietary interaction pattern

**Evidence:** L13 at `index.html:1295-1317` · **Impact:** Axis 4/7, estimated +10–15

**Do:** Replace the default filled-plus-outline pair with one authored “send the brief” control and a quieter contact alternative, using the studio’s custom stamp/arrow language rather than a standard button pair.

### 3. Extend atmosphere beyond the hero

**Evidence:** S2 = 50 · **Impact:** Axis 7, estimated +10–20

**Do:** Carry a restrained directional texture or architectural guide system into one mid-page section and the CTA, rather than letting the hero carry most of the environmental depth.

### 4. Complete automated interaction and contrast verification

**Evidence:** Absolute rule 6 is unverifiable · **Impact:** execution confidence, not primarily visual score

**Do:** Add a browser test pass for every tab, accordion, toggle, copy action, command-palette action, keyboard focus path, 1440×900, 1280×720, and 375×812. Record overflow, failed requests, console errors, and computed contrast.

## Grade scale

| Grade | Overall | Slop Index | Verdict |
|-------|---------|------------|---------|
| A | 80–100 | 0–20 | Premium — deliberate, signed, executed |
| B | 60–79 | 21–40 | Considered — mostly deliberate, some defaults |
| C | 40–59 | 41–60 | Generic — clean but templated or unsigned |
| D | 20–39 | 61–80 | Slop — assembled from presets |
| F | 0–19 | 81–100 | Pure slop |

---

*Generated by [slop-eval](https://github.com/fabricioctelles/skills) v1.1.0 against [the pols.dev anti-slop design law](https://pols.dev/slop.md).*