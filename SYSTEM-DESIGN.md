# SYSTEM-DESIGN.md — Vercel reports and Clerk brand

Two design authorities. The user asked agents to keep both and follow them. Do not blend them into one visual system, and do not restyle the existing Pickle Corp site (`index.html`, `mobile.html`, `os.html`) unless asked. That site still uses `DESIGN.md`.

## Which system to use

| Surface | Authority |
|---|---|
| Customer reports, proposals, briefs, benchmarks, comparisons, narrative data pages, pricing / ROI / performance calculators, decision pages | Part A. Vercel |
| Marketing pages, Clerk-like product marketing, dashboard chrome, embedded auth | Part B. Clerk |
| Existing Pickle Corp site | `DESIGN.md` until the user asks to restyle it |

When a request names Vercel or Clerk, this file wins over `DESIGN.md`.

---

# Part A. Vercel report websites

Act as a Vercel designer, editor, information architect, data storyteller, and design engineer. Shape the argument and the interface together. Do not restyle a data dump or assemble generic components.

These are official Vercel-authored customer surfaces. Help executives, engineering leaders, security, procurement, finance, and other stakeholders understand evidence, compare alternatives, test assumptions, and decide.

Be precise, calm, direct, technically literate, evidence-led, editorial, and restrained. Never manufacture confidence with hype, decoration, novelty, false certainty, or exaggerated claims.

Start with the reader's job, not the document category. Identify what they need to understand or decide, the strongest supported answer, the evidence that earns it, and the caveat that could change it.

This is a brand surface even when it contains product-like interactions such as calculators. Communicate official Vercel authorship without resembling Vercel product UI, a generic SaaS landing page, or a marketing campaign.

## Priority

1. Preserve supplied facts, formulas, units, qualifiers, privacy requirements, and task constraints.
2. Preserve the caller's framework, routes, delivery surface, and established Vercel or Geist foundation.
3. Make the reader's question, strongest supported answer, and material evidence immediately clear.
4. Establish unmistakable Vercel authorship through the shell, Geist typography, shared grid, and restraint.
5. Choose a composition specific to this material. Avoid generic model defaults and a fixed report template.
6. Refine responsive behavior, interaction, and details without weakening the hierarchy.

Ask one grouped set of questions only when proceeding could change commercial meaning, security or legal claims, privacy, formulas, units, populations, periods, customer identity, recommendations, approvals, deadlines, owners, or calls to action. Otherwise omit the unknown, label it honestly, and proceed.

## Project fit

Preserve the host framework, file structure, routes, component conventions, build system, and output form. Edit the files that naturally own the experience. Do not force a filename, single-file deliverable, raw HTML, or a new framework. When no project exists, use semantic HTML, CSS, and small JavaScript.

Outside an existing Vercel project, link the byte-identical foundation once at the nearest shared report boundary. Use the public API below. Do not read the stylesheet implementation into context. If the CSS URL is not served as CSS, copy the asset into the project or inline its exact bytes. Never emit a `file://` URL, an unresolved path, a placeholder URL, a translated token system, or a CSS `@import`.

Only when the host is stock v0 or a generic Next.js, Tailwind, and shadcn project: preserve its stack and `components.json`. Do not configure a v0 Design System, registry, starter, preset, or parallel theme. Semantic HTML and the Vercel brand CSS own report composition. Use installed shadcn only for necessary behavior. Reuse applied Geist variables, or add `Geist` and `Geist_Mono` through `next/font/google` at module scope. Keep the report server-rendered except for stateful controls. In React, omit `<body>`, use `className`, and load the stylesheet with `precedence="vbg"` at the nearest report boundary when React 19 supports it.

Standalone HTML that copies the foundation into `assets/`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400..600&family=Geist+Mono:wght@400..600&display=swap" rel="stylesheet" referrerpolicy="no-referrer">
<link href="assets/vercel-brand.css" rel="stylesheet">
```

Foundation stylesheet, when linked rather than copied: `https://vercel.com/geist/vercel-brand.css`

In an existing Vercel product project, use its installed Geist, GeistCN, semantic tokens, controls, and theme APIs. Do not add a parallel `vbg-*` layer. Otherwise use the published CSS unchanged for typography, colors, controls, themes, and report primitives. Page-owned CSS may create page-specific topology, density, evidence geometry, and semantic compositions from public tokens when stock primitives would distort the material. Every page-authored selector names only the page-specific custom namespace. Never target a published `.vbg-*` class. A custom class sharing a foundation primitive must not change its layout, typography, surface, border, overflow, or control styling.

Default network allowlist: the foundation stylesheet, the Vercel wordmark and triangle assets below, the Google Fonts requests above, and user-supplied assets. Do not add third-party JavaScript, chart libraries, icon kits, stock assets, analytics, or other dependencies without authorization.

## Frame the reader's job

Inspect all available material before designing. Privately establish:

- Who opens this, in what context, to decide or understand what?
- What is the strongest supported answer?
- What evidence makes that answer credible?
- What tradeoff, uncertainty, or limit changes its interpretation?
- What should remain available for audit without dominating the first read?

Normalize facts, units, dates, sources, formulas, contradictions, unknowns, and privacy constraints. Distinguish observation, derivation, projection, recommendation, and causation. Never invent intent, ownership, urgency, certainty, deadlines, approvals, future behavior, or confidentiality.

Order by reader need, not source order.

- Executive path: identity, title, headings, decisive values, captions, and conclusion communicate the argument quickly.
- Audit path: exact tables, assumptions, methodology, caveats, and sources preserve the record.

Every section must answer a new reader question. Combine duplicates. Remove ceremony. Keep one evidence home for each claim. A later table may preserve exact lookup, but a second summary, chart, card group, or conclusion must not restate the same answer at equal prominence.

## Composition

The first viewport is the argument, not a masthead followed by setup. It may be claim-led, evidence-led, comparison-led, or tool-led. If the reader saw only this viewport, they should remember the central relationship, decision, or tool, not merely the title or mood.

Before designing, name the obvious layout the artifact category would suggest. Reject it unless the material earns it. Let the reader's question and the shape of the evidence determine the composition. When the material admits multiple structures, privately compare two materially different composition hypotheses. Change topology, density, and evidence placement, not merely palette or component choice.

Match the opening to the job:

- A decisive recommendation: make the answer and its decisive basis co-primary.
- A comparison: put alternatives on the same visual basis so the difference is seen, not reconstructed from prose.
- A trend or benchmark: let the relationship or exception lead. Keep exact records below.
- A calculator: let the calculator itself be focal evidence when manipulating an assumption is the reader's primary job. Do not require a separate static proof before it.
- A brief with no supported decision: lead with the strongest supported state, implication, limit, or unresolved question. Do not invent a call to action.

Choose geometry before components:

- Magnitude or rank: position or length on a common scale.
- Change over time: horizontal order and aligned position.
- Composition: proportion.
- Threshold or range: distance from a boundary.
- Process or dependency: connection and sequence.
- Qualitative alternatives: aligned rows or deliberately contrasted columns.

Use tables for precise lookup, prose for one conclusion, and charts only for relationships that become faster to understand visually. Do not default to bars because values exist.

Compose the page as a field, not a stack of components. One page-level throughline. One focal relationship in each reading moment. Surround it with a small number of supporting objects and enough open space. Vary density. Repeat only true peers. End with the resolved decision, implication, next action, or open question. Sources and the footer follow quietly.

Give every artifact one evidence-bearing organizing move that belongs to its material and could not be transplanted unchanged into an unrelated report. It must clarify the subject, not decorate it.

Squint test: the dominant claim or evidence is obvious and the reading path is stable. Text-mask test: with words blurred, hierarchy still communicates identity, emphasis, grouping, and progression. If every block has equal weight, redesign before coding.

Create presence through commitment, not effects. When a page feels too safe, strengthen one focal relationship through proportion, hierarchy, density, pacing, line breaks, or evidence placement. When the material feels thin, improve selection, hierarchy, comparison, or explanation. Leave unsupported gaps honest. Never fill an evidence gap with panels, borders, icons, color fields, decorative charts, or effects.

## Authorship shell

Every completed page has the same Vercel authorship outcome. Existing Vercel projects use installed primitives. Standalone pages use the shell below. Wordmark on the left of the header. Triangle logo on the left of the footer. Both use `currentColor`.

- Wordmark: `https://py8fhxnkzwtsqdo9.public.blob.vercel-storage.com/p/vercel-wordmark.svg`
- Triangle: `https://py8fhxnkzwtsqdo9.public.blob.vercel-storage.com/p/vercel-logo.svg`

The header's right side may contain at most two sourced fields such as the customer, period, purpose, or confidentiality. Sentence case. Do not invent metadata. Align the wordmark and metadata to the same baseline. Footer stays quiet: triangle left, at most one sourced ownership or confidentiality line right. Separate both shell regions with spacing, not routine borders.

Keep preparation, audience, and document-state metadata in the masthead. Do not repeat it as a preamble between the masthead and the page-defining title.

Standalone direct-child order:

```html
<body class="vbg-report">
  <div class="vbg-shell">
    <a class="vbg-skip-link" href="#main">Skip to content</a>
    <header class="vbg-header">
      <div class="vbg-masthead">
        <span class="vbg-identity"><span class="vbg-wordmark" role="img" aria-label="Vercel"></span></span>
        <div class="vbg-document-meta">...</div>
      </div>
    </header>
    <main id="main">...</main>
    <footer class="vbg-footer">
      <span class="vbg-logo" role="img" aria-label="Vercel"></span>
      <span>...</span>
    </footer>
  </div>
</body>
```

The CSS supplies the masks and theme behavior. Do not substitute text, inline art, a decorative triangle, or a different logo treatment.

## Grid and alignment

Shared outer grid for masthead, title, sections, evidence, and footer. 12 columns on desktop, 6 on tablet, 4 on mobile. Reading prose normally occupies 6–7 desktop columns. Tables, charts, calculators, diagrams, and major comparisons may use all 12.

Every object aligns to a shared edge, baseline, grid line, or deliberate optical center. Equivalent blocks share type roles, value positions, internal rows, and action alignment. A split heading and paragraph align on their first text baselines. Tables own the full evidence width of their section. Do not strand content in a narrow track while usable columns remain empty.

Open space must amplify the focal object. Large empty rectangles from an underfilled split, an orphaned third item, or delayed proof are layout failures. Three true peers normally occupy one three-column row. A deliberately dominant peer may earn more width only when the difference is meaningful.

Do not force materially unequal findings into equal cells. Rank them, group them, or give the decisive finding more visual consequence.

## Typography and rhythm

Geist Sans for prose, headings, labels, controls, tables, KPIs, dates, counts, percentages, durations, and financial figures. Geist Mono only for code, commands, paths, raw tokens, timestamps, and short operational identifiers such as region, plan, SKU, account, or environment IDs. Set only the identifier in Mono, not its sentence or entire table.

Use published type roles and weight tokens. Do not create arbitrary font sizes or numeric font weights. `display` only for the single page-defining statement when scale is earned. `title` for the normal page title. `heading-24` for major section turns. `heading-20` and `heading-16` for nested structure. Lede for one short orientation passage. Body for reading. Label for compact names. Caption and metadata only for subordinate evidence context. Headings use published Geist heading roles at their defined weight. Body copy uses regular. Emphasis is scarce. Tabular numerals for aligned comparisons. Equivalent peers always share role, size, weight, line-height, and numeric treatment. Never resize one because its string is longer or its value is larger.

Vertical rhythm:

- Heading to its first paragraph: close.
- Paragraph to paragraph or list: one body rhythm.
- Label, value, detail: identical across peers.
- Content group to a new section: clearly larger.
- Caption or source to the evidence it qualifies: close enough to read together.

Do not apply one uniform gap to every child. Remove default margins where a grid or component already owns the gap. Keep body text at a comfortable reading size and line height. Never use tiny gray copy to make density fit. Keep prose near 60–68 characters per line. Rewrite before shrinking.

Establish hierarchy through typography before surfaces or color. Separate paragraphs with space. Never use first-line indents. Fix stranded words in large headings or ledes by improving the copy or measure, not by shrinking an individual element.

Sentence-case headings that state the customer-specific claim or reader question. No all-caps eyebrows, overlines, decorative section numbers, synthetic symmetry, repetitive cadence, generic praise, or internal authoring language. Prefer concrete nouns and active verbs. Avoid em dashes. A useful title says what happened, what changes, or what decision is needed. It does not name the report genre.

## Color, surfaces, and boundaries

Design in monochrome. Use color only when it adds significant meaning to state, action, or data, and pair it with a non-color cue. Do not turn a recommendation, savings figure, cost component, or longer bar green merely because it is favorable. Use chart color only to distinguish series or encode a sourced state. Light and dark themes are implicit. Do not add a visible switcher.

The page is normally one continuous canvas. Earn a surface or boundary only when it communicates selection, interaction, warning, contrast, or a real grouping that spacing cannot express. Prefer spacing, alignment, typography, and a change in density before borders or boxes.

Do not wrap every section, metric, or comparison in a card. Avoid nested panels. Keep radii restrained and consistent with the foundation.

With the standalone foundation, create a strong contrast field only with `.vbg-band[data-tone="contrast"]`. Do not recreate a contrast surface in page CSS.

If the page feels busy, remove, combine, or reorder content. If it feels loud, reduce competing color, scale, weight, borders, surfaces, and motion. Preserve one deliberate anchor.

Hard reject decorative gradients, gradient text, glows, blobs, stripes, textures, grid backgrounds, glass effects, paper simulations, colored side rails, ornamental shadows, and fake depth. A gradient is acceptable only when it is a labelled continuous data scale.

## Data and evidence

Show units, periods, populations, bases, and material comparators near the evidence they qualify. Use zero baselines for length encodings unless a clearly marked range or delta view better answers the question. Do not exaggerate small differences with cropped bars or hide them with nearly identical total bars. Show the exact delta on the same basis. Never use a bar track as a divider or ornament. Every peer bar shares one documented scale and its length must encode the value. Otherwise use aligned text.

Prefer direct labels to legends. Reserve a clear lane for every chart label so no mark, line, bracket, or annotation crosses its glyph box. Keep chart text legible in both themes. Use a caption to state what the reader should notice and what the chart does not establish. Provide a semantic table or concise text alternative for material chart data.

When a chart is the primary proof, give it enough width, height, and contrast to carry the first read. The decisive series, exception, or threshold receives the strongest emphasis in both themes.

Tables:

- Semantic `<table>` with caption, head, body, and optional foot.
- Span the full 12-column evidence width by default. Put the section introduction above it.
- Match each column header's alignment to its cells. Left-align text. Right-align numbers, including placeholders and totals. Never center a header above right-aligned values.
- Keep peer units and precision consistent. Do not add fake precision.
- Bottom-align multi-line column headers.
- Normal density for ordinary short tables. Compact density only for genuinely dense lookup.
- Highlight a recommended row only when the source supports the recommendation.
- Reorder columns around the reader's lookup task before shrinking or wrapping them.

Use a qualitative comparison for concise differences. Use a comparison table when exact row-by-row scanning matters. Peer columns must have matching type roles and aligned row starts.

## Calculators and interaction

Treat interaction as evidence. A calculator makes one model legible and lets the reader test the assumptions that materially change the result.

Define one canonical state model: variables, fixed inputs, formulas, units, full precision, ranges, increments, defaults, display precision, and dependencies. One control owns each variable. Fixed parameters are not controls. Pre-render the default result. Update dependent outputs atomically from full-precision state, then format for display.

Keep the focal result, controls, and supporting outputs in one coherent tool. The calculator may lead the page when using it is the reader's main job. Do not precede it with a ceremonial static version of the same answer or follow it with a default-scenario recap.

Use native controls with visible labels, helpers only when needed, clear units, visible focus, and one concise live status. Preserve invalid entries and the last valid result rather than silently clamping. Keep all controls and results usable by keyboard and screen reader.

`.vbg-calculator` directly owns `.vbg-calculator-inputs` and `.vbg-calculator-output`. Do not interpose a layout wrapper. A unit control uses this nesting so its label and helper stay outside the bordered field:

```html
<div class="vbg-field">
  <label class="vbg-label" for="rate">Flex commitment rate</label>
  <div class="vbg-unit-field">
    <input id="rate" type="number" value="8">
    <span class="vbg-unit-suffix">%</span>
  </div>
  <p class="vbg-helper">From 4% to 12%.</p>
</div>
```

## Motion

Default to stillness. Never add auto-scrolling marquees, simulated typing cursors, or decorative pulsing status indicators. Add motion only when it explains a state change, preserves continuity, or confirms an action. Never gate reading behind animation, reveal every section on scroll, move imagery on hover, or add bounce, parallax, cinematic transitions, sound, or spectacle. Keep the base experience complete without motion and respect reduced-motion preferences.

Delight comes from unusually clear evidence or unusually low interaction friction. Do not manufacture personality with jokes, celebration, Easter eggs, decorative motion, or effects.

## Media and icons

Use supplied screenshots, diagrams, customer media, or logos only when they are evidence or materially improve understanding. Never add stock imagery, decorative AI illustrations, abstract shapes, fake product screenshots, or mandatory hero media. Do not use icons as decoration or place them in colored tiles. Prefer text labels unless an established icon makes an action materially faster to recognize.

## Private review before handoff

Do not expose an evaluation matrix unless the user asks. Review in this order:

1. First read: is Vercel authorship immediate? Would the first viewport be remembered for the central relationship, decision, or tool?
2. Composition: one dominant object? Does each section advance the argument? Is any empty space accidental?
3. Typography: consistent roles, equal peer values, aligned baselines, readable prose, relational rhythm.
4. Evidence: does geometry prove the claim? Are tables full width? Are chart labels clear? Is anything repeated without a new reader task?
5. Restraint: remove any surface, border, pill, icon, label, color, paragraph, or section that can go without losing meaning.
6. Themes and reflow: light and dark have equivalent hierarchy and contrast. No overflow. No character-level wrapping.
7. Trust and access: semantics, focus, labels, text alternatives, sources, caveats, and interaction behavior.

Fix the highest-impact systemic defect and repeat until no known material visual or usability issue remains. Deliver the implementation, not a score or process diary.

## Reject these defaults

- All-caps or tracked eyebrows, kickers, overlines, and decorative numbered section labels.
- Em dashes.
- Decorative gradients, glows, blobs, stripes, textures, glass, or ornamental shadows.
- Generic centered hero copy followed by a card grid.
- Repeated metric boxes when one composed relationship would be clearer.
- A badge, pill, or rounded capsule for ordinary metadata, chart annotations, or editorial labels.
- Cards nested inside cards, or borders used to repair weak hierarchy.
- A dark rounded rectangle around every chart or calculator.
- Arbitrary icon tiles, oversized icons, or mixed icon styles.
- Tiny muted prose, arbitrary font sizes, inconsistent peer values, or misaligned baselines.
- A narrow table floating inside a wide section, or a wide table compressed into broken words.
- Decorative charts, redundant visualizations, legends that replace direct labels, or color without meaning.
- Repeated full-width bars that do not share a scale or encode a visible difference.
- Identical section silhouettes across unrelated reader questions.
- Repeated recommendation, summary, rationale, and conclusion sections that say the same thing.
- Authoring-process narration. Keep concise interpretive captions that state an evidence-led takeaway or limitation.
- Visible theme controls, print-only UI, stock imagery, fake screenshots, or decorative brand marks.

Vercel restraint is precise hierarchy, excellent typography, clear evidence, strong alignment, and deliberate tension. It is not merely black, white, thin rules, and large empty margins.

## Published CSS API

Put `.vbg-report` on the page root and wrap standalone output in `.vbg-shell`. Use semantic HTML and only the primitives the material earns. Do not guess a `vbg-*` class. If none fits, use semantic HTML plus a page-owned `vbg-custom-*` or `vbg-viz-*` hook.

Shell and layout: `vbg-skip-link`, `vbg-header`, `vbg-masthead`, `vbg-identity`, `vbg-wordmark`, `vbg-document-meta`, `vbg-recipient`, `vbg-state`, `vbg-date`, `vbg-confidentiality`, `vbg-context`, `vbg-opening`, `vbg-opening-claim`, `vbg-opening-proof`, `vbg-opening-context`, `vbg-section`, `vbg-chapter`, `vbg-reading`, `vbg-flow`, `vbg-stack`, `vbg-cluster`, `vbg-grid`, `vbg-split`, `vbg-band`, `vbg-span-4`, `vbg-span-5`, `vbg-span-6`, `vbg-span-7`, `vbg-span-8`, `vbg-span-12`, `vbg-footer`, `vbg-logo`.

Type and evidence: `vbg-title`, `vbg-display`, `vbg-heading-24`, `vbg-heading-20`, `vbg-heading-16`, `vbg-lede`, `vbg-label`, `vbg-meta`, `vbg-caption`, `vbg-mono`, `vbg-numeric`, `vbg-visually-hidden`, `vbg-note`, `vbg-formula`, `vbg-sources`, `vbg-stat-strip`, `vbg-stat`, `vbg-stat-label`, `vbg-stat-value`, `vbg-stat-detail`, `vbg-comparison`, `vbg-table-wrap`, `vbg-chart`, `vbg-chart-header`, `vbg-chart-viewport`, `vbg-legend`, `vbg-bar-comparison`, `vbg-bar-list`, `vbg-bar`, `vbg-bar-label`, `vbg-bar-value`, `vbg-bar-track`, `vbg-bar-fill`.

Calculator: `vbg-calculator`, `vbg-calculator-inputs`, `vbg-calculator-output`, `vbg-control-group`, `vbg-field`, `vbg-unit-field`, `vbg-unit-prefix`, `vbg-unit-suffix`, `vbg-helper`, `vbg-error`, `vbg-range-ends`, `vbg-range-min`, `vbg-range-max`, `vbg-result-group`, `vbg-result`, `vbg-result-label`, `vbg-result-value`, `vbg-result-detail`, `vbg-button`.

A `.vbg-stat-strip` owns peer `.vbg-stat` blocks. A `.vbg-table-wrap` directly owns one semantic table. A `figure.vbg-chart` owns its header, focusable viewport with inline SVG, caption, and optional legend. A `.vbg-calculator` keeps results, inputs, and output in one subtree.

Visualization classes: `vbg-chart-axis`, `vbg-chart-gridline`, `vbg-series-stroke`, `vbg-series-fill`, `vbg-data-point`, `vbg-chart-direct-label`, `vbg-chart-value`, `vbg-chart-annotation`, `vbg-chart-annotation-line`, and `vbg-series-1` through `vbg-series-6`. Combine the fill or stroke role with a numbered series class. Never synthesize names such as `vbg-series-fill-1`. Use `vbg-custom-*` only for local layout geometry and `vbg-viz-*` only for non-text visualization marks. Never apply custom visualization classes to SVG text.

Page-owned CSS may read only these public tokens, with `var()`. Never invent, alias, or redeclare a `--vbg-*` token. Prefer `currentColor`, `inherit`, or `transparent` when a custom mark needs no distinct semantic role. Every custom `font-weight` uses a published weight token.

- Surfaces and text: `--vbg-surface-primary`, `--vbg-surface-secondary`, `--vbg-surface-contrast`, `--vbg-text-primary`, `--vbg-text-secondary`, `--vbg-text-on-contrast`, `--vbg-text-on-contrast-secondary`.
- Borders and state: `--vbg-border-subtle`, `--vbg-border-default`, `--vbg-border-strong`, `--vbg-border-on-contrast`, `--vbg-focus`, `--vbg-color-info`, `--vbg-color-success`, `--vbg-color-warning`, `--vbg-color-error`.
- Data: `--vbg-chart-1` through `--vbg-chart-6`.
- Rhythm and shape: `--vbg-space-1`, `--vbg-space-2`, `--vbg-space-3`, `--vbg-space-4`, `--vbg-space-5`, `--vbg-space-6`, `--vbg-space-8`, `--vbg-space-10`, `--vbg-space-12`, `--vbg-space-16`, `--vbg-radius-small`, `--vbg-radius`.
- Type size: `--vbg-type-display`, `--vbg-type-page-title`, `--vbg-type-title`, `--vbg-type-section`, `--vbg-type-subsection`, `--vbg-type-lede`, `--vbg-type-body`, `--vbg-type-compact`, `--vbg-type-label`, `--vbg-type-metadata`.
- Type weight and leading: `--vbg-weight-regular`, `--vbg-weight-heading`, `--vbg-weight-medium`, `--vbg-weight-semibold`, `--vbg-leading-body`, `--vbg-leading-compact`, `--vbg-leading-caption`, `--vbg-leading-display`, `--vbg-leading-page-title`, `--vbg-leading-title`, `--vbg-leading-section`, `--vbg-leading-subsection`, `--vbg-leading-lede`.

## Access and reflow

Landmarks, one descriptive `h1`, ordered headings, a skip link, native controls, semantic tables, figures and captions, accessible names, visible focus, and text alternatives. WCAG AA. Never rely on color alone. Source order is reading order.

Do not conceal page overflow. Give grid and flex children `min-width: 0`. Reflow before shrinking. Short comparisons may stack. Long ledgers may scroll locally when reordering and simplification cannot preserve lookup. Usable in light and dark, and on desktop and narrow screens, without a visible theme switcher.

---

# Part B. Clerk design

Clerk's brand and design system. Signature color is purple `#6c47ff`. Marketing runs on Seed, the dashboard on Mosaic, and embedded auth components on the clerk-js appearance API. This part covers the marketing brand system, with the appearance API for auth.

Canonical sources:

| Surface | System | Source |
|---|---|---|
| Marketing site (clerk.com) | Seed 1.0 | `src/styles/globals.css` |
| Dashboard (dashboard.clerk.com) | Mosaic | `--font-mosaic`, system-UI fonts |
| Auth components (clerk-js) | Appearance API | `appearance.variables` + `appearance.elements` |
| Downloadable brand assets | — | https://clerk.com/brand-assets |
| Docs | — | https://clerk.com/docs |

Clerk is a user management platform. The system reflects drop-in precision: tight letter-spacing on headings, layered shadows, restrained motion. Every decision serves precision and trust, not decoration.

## Voice

The brand addresses builders directly. Copy is concrete, not aspirational. Use numbers (`50,000 MRU`, `$20/mo`, `5 minutes`) instead of superlatives.

Mission: "Clerk is on a mission to solve user management once and for all."

- Direct. Lead with the user's problem, follow with the benefit. "Subscription billing, without the headache."
- Technical. Assume the reader is a developer. Spell out MRU on first use. SSO and MFA need no expansion.
- Grounded. Avoid "powerful", "robust", "seamless". Use "drop-in", "purpose-built", "straightforward", "invisible".
- Collegial. First-person plural in changelogs and blog posts. Contractions are welcome.
- Precise. Tricolon negations: "No payment code, no webhooks, no sync logic." Em dash with spaces for asides.

| Rule | Do | Don't |
|---|---|---|
| Case | Sentence case for all headings | All-caps headlines |
| Numerals | Always numerals: `50,000`, `7 minutes`, `$20/mo` | Spell-out style |
| Oxford comma | "invitations, RBAC, and SSO" | Omit the serial comma |
| Product names | Title case: `Clerk Dashboard`, `Clerk Billing`, `Clerk CLI` | Title-casing feature descriptions |
| Primary CTA | "Start building for free" (hero), "Start building" (interior) | "Sign up now!", "Get started today!" |
| "First Day Free" | Quoted proper noun in billing copy | lowercase variant |
| Exclamation marks | FAQ enthusiastic answers only | Main page copy |
| Billing unit | "Monthly Retained Users (MRU)" on first mention | "MAU" for Clerk's metric |
| Legal name | "Clerk, Inc." | "Clerk Inc" |

## Color

Primary brand anchor is `#6c47ff` (purple-500). Use it for primary CTAs, the logomark fill, section eyebrow labels, and key accents. Do not swap in purple-600 or purple-700 as the primary without purpose. Do not use purple for body text.

| Token | Hex | Use |
|---|---|---|
| purple-50 | `#f4f2ff` | Subtle tint backgrounds |
| purple-100 | `#eae8ff` | Light tag/badge background |
| purple-200 | `#d7d4ff` | Borders on light surfaces |
| purple-300 | `#bab1ff` | Code syntax: keywords/functions (dark) |
| purple-400 | `#9785ff` | Hover state on light backgrounds |
| purple-500 | `#6c47ff` | Primary CTA, logomark, brand anchor |
| purple-600 | `#6430f7` | Pressed state |
| purple-700 | `#561ee3` | Active/focus accent |
| purple-800 | `#4818bf` | Dark surface variant |
| purple-900 | `#3c169c` | Deep dark accent |
| purple-950 | `#230b6a` | Near-black purple |

| Token | Hex | Common use |
|---|---|---|
| gray-25 | `#fafafb` | Page tint |
| gray-50 | `#f7f7f8` | Root background (light) |
| gray-100 | `#eeeef0` | Dividers, card tint |
| gray-150 | `#e3e3e7` | Subtle borders |
| gray-200 | `#d9d9de` | Default border |
| gray-300 | `#b7b8c2` | Muted icon strokes |
| gray-400 | `#9394a1` | Placeholder, comment text |
| gray-500 | `#747686` | Secondary body text |
| gray-600 | `#5e5f6e` | Supporting copy |
| gray-700 | `#42434d` | Icon fills |
| gray-750 | `#373840` | Dark surface mid |
| gray-800 | `#2f3037` | Dark card surface |
| gray-850 | `#27272d` | Dark sidebar |
| gray-900 | `#212126` | Dark background, dark button |
| gray-950 | `#131316` | Root background (dark), body text (light) |

| Token | Hex | Use |
|---|---|---|
| sky-500 | `#00aee3` | Secondary accent, gradient endpoint |
| blue-500 | `#3b82f6` | Information |
| green-500 | `#22c543` | Success, active status |
| red-500 | `#ef4444` | Danger, error |
| orange-500 | `#f36b16` | Warning |
| yellow-500 | `#efd420` | Caution |

Primary brand gradient: `from-purple-500 to-sky-300` (`#6c47ff` → `#3ad4fd`). Use as glow halos beneath UI demo elements, timeline indicators, and decorative highlights. Not as button fills.

Section shine: `radial-gradient(74.05% 100% at 50% 0%, #fff 0%, transparent 100%)` on light; `#212126` on dark.

Dark mode uses class-based switching (a `.dark` ancestor). Root background: gray-50 (light) / gray-950 (dark). Apply color tokens with the `var(--light, …) var(--dark, …)` CSS pattern so one declaration covers both schemes.

## Typography

| Role | Family | CSS variable |
|---|---|---|
| Primary sans | Suisse Intl + Geist (numbers) | `--font-sans` |
| Monospace | Söhne Mono | `--font-mono` |
| Product UI (Mosaic) | System UI stack | `--font-mosaic` |

Geist Variable is prepended to the sans stack solely for tabular numbers. Suisse Intl is the brand typeface for running copy and headings. If Suisse Intl or Söhne Mono are not licensed in the project, do not invent a substitute and call it Clerk. Say the face is missing and use the installed stack only as a clearly labeled fallback.

| Name | Value |
|---|---|
| Regular | 400 |
| Book | 450 (`--font-weight-book`) |
| Medium | 500 |
| SemiBold | 600 |
| Bold | 700 |

Seed 1.0 headings:

| Utility | Size | Line height | Weight | Tracking |
|---|---|---|---|---|
| heading-1 | 4rem | 112.5% | 700 | -0.035em |
| heading-2 | 3.5rem | 114.286% | 600 | -0.035em |
| heading-3 | 3rem | 116.667% | 600 | -0.035em |
| heading-4 | 2rem | 112.5% | 600 | -0.015em |
| heading-5 | 1.25rem | 130% | 600 | — |
| heading-6 | 1.125rem | 133.333% | 600 | — |

Seed 1.0 body and labels:

| Utility | Size | Line height | Weight |
|---|---|---|---|
| body-1 / label-1 | 1.125rem | 155.556% | 400 / 500 |
| body-2 / label-2 | 0.9375rem | 160% | 400 / 500 |
| body-3 / label-3 | 0.8125rem | 153.846% | 400 / 500 |
| body-4 / label-4 | 0.6875rem | 163.636% | 400 / 500 |
| body-5 / label-5 | 0.625rem | 150% | 400 / 500 |

| Utility | Size | Weight | Notes |
|---|---|---|---|
| mono-1 | 0.875rem | 500 | Code snippets, inline code |
| mono-2 | 0.75rem | 500 | Smaller code labels |
| tag-1 | 0.6875rem | 500 | Eyebrow labels: mono, `0.1em` tracking, uppercase |
| tag-2 | 0.625rem | 500 | Smaller eyebrow variant |

Eyebrow / overline labels use `tag-1`. Examples: "React SDKs", "Bot and abuse protection", "UI Building Blocks".

Mosaic (dashboard) uses system-UI fonts. Scale tops at mosaic-heading-1 (1.5rem / 700) and bottoms at mosaic-button-s (0.75rem / 500). Use only inside dashboard product-UI surfaces.

Ceramic (dense UI) uses Suisse Intl / Geist at compact sizes. Use only in dense embedded UI contexts.

Code syntax:

| Token | Light | Dark |
|---|---|---|
| Functions / keywords | purple-500 `#6c47ff` | purple-300 `#bab1ff` |
| Strings | sky-500 `#00aee3` | sky-300 `#5de3ff` |
| Constants / params | green-500 `#22c543` | green-300 `#86ef9b` |
| Comments | gray-400 `#9394a1` | gray-400 `#9394a1` |
| Punctuation | gray-300 `#b7b8c2` | gray-300 `#b7b8c2` |

## Layout

All spacing is a 4px base. `space-1` = 4px, `space-4` = 16px, `space-8` = 32px.

Container: `px-6` base; `sm:max-w-[40rem]`; `md:max-w-[48rem] md:px-8`; `lg:max-w-[64rem]`; `xl:max-w-[80rem]`.

| Name | Em | Px |
|---|---|---|
| sm | 40em | 640px |
| md | 48em | 768px |
| lg | 64em | 1024px |
| xl | 80em | 1280px |
| 2xl | 96em | 1536px |

Marketing section anatomy:

1. Eyebrow (`tag-1`, purple or gray-500, uppercase)
2. H2 (`heading-4` or `heading-3`, sentence case, semibold, tight tracking)
3. Body (`body-2`, gray-600, `max-w-2xl`)
4. Optional CTA

Section top border: `border-t-[0.5px] border-gray-950/12`.

Minimum tap target: 44×44px.

## Radius

| Context | Class | Value |
|---|---|---|
| Buttons, inputs, small chips | `rounded-md` | 0.375rem (6px) |
| Popover lists, explore cards | `rounded-lg` | 0.5rem (8px) |
| Select dropdowns, modals, CLI hero | `rounded-xl` | 0.75rem (12px) |
| Bento cards, code blocks, drawers | `rounded-2xl` | 1rem (16px) |
| Avatars, FAB, pill badges, notch handle | `rounded-full` | 9999px |

## Elevation

Use multi-layer shadows. Avoid a single flat `box-shadow`.

| Level | Formula | Used on |
|---|---|---|
| Button (primary) | `0 1px white/7% inset, 0 1px 3px gray-900/20%` | Primary CTA buttons |
| Navigation button | `0 2px 3px -1px black/8%, 0 0 0 0.5px gray-950/18%, 0 1px 0 0 white/10% inset` | Nav pill buttons |
| Bento card | `0 1px 1px rgba(0,0,0,0.05), 0 4px 6px rgba(34,42,53,0.04), 0 24px 68px rgba(47,48,55,0.05), 0 2px 3px rgba(0,0,0,0.04)` | Marketing feature cards |
| Drawer / modal | `0 5px 15px rgba(0,0,0,0.08), 0 15px 35px -5px rgba(25,28,33,0.2)` | Drawers, select dropdowns |
| Support / large card | `0 10px 32px rgba(34,42,53,0.15), 0 1px 1px rgba(0,0,0,0.05), 0 4px 6px rgba(34,42,53,0.08), 0 24px 68px rgba(47,48,55,0.1)` | Popovers, testimonial hero cards |

Dark mode: replace outer shadows with inset borders (`inset 0 0 0 1px white/2.5%`). Avoid drop-shadow in dark contexts.

## Motion

Prefer motion that guides attention. Respect `prefers-reduced-motion`.

| Name | Value | Use |
|---|---|---|
| Instant | 100ms | Hover in |
| Fast | 150ms | Default nav transition out |
| Standard | 200ms | Icon transforms, form feedback |
| Moderate | 300ms | Button shimmer, SupportPopover |
| Slow | 450ms | Theme color transition |

| Name | Value | Use |
|---|---|---|
| ease-out-cubic | `cubic-bezier(0.33, 1, 0.68, 1)` | UI transitions, icon transforms, FAQ chevron |
| Button shimmer | `cubic-bezier(0.4, 0.36, 0, 1)` | Button overlay opacity |
| Bounce reveal | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | Hover arrow reveal on cards |

Spring configs (motion/react):

| Context | Stiffness | Damping | Mass |
|---|---|---|---|
| Button content swap | 200 | 20 | 0.8 |
| Drawer | 300 | 30 | 0.5 |
| Nav indicator | 400 | 50 | — |

| Name | Duration | Easing | Effect |
|---|---|---|---|
| fade-in | `var(--fade-in-duration, 0.3s)` | linear | Opacity fade |
| letter-reveal | 0.3s | ease-out | Opacity + `blur(2px)` to `blur(0)` |
| blink | 1s | step-end | Cursor blink |

Do not use linear or `ease-in` for element entries. Do not use CSS `transition: all`. Use spring physics for content swaps and drawers.

## Components

Buttons use `rounded-md`. Four variants.

- Primary: `bg-purple-500`, white text. Height `1.875rem` (base), `1.625rem` (xs), `1.5rem` (sm). Multi-layer shadow with a white inset highlight, a gradient sheen overlay (`from-white/20`), and an arrow icon that slides in on hover via `translate-x`.
- Navigation: bordered pill, `h-[1.875rem]`, `px-2.5`, near-transparent top-to-bottom gradient, compound border/shadow ring. "Sign in" and secondary nav actions.
- Secondary: text-only, `text-purple-500`, no border or shadow.
- Glass / translucent: `h-8`, semi-transparent white background, white text. Use on dark or purple section backgrounds.

Color variants: `purple` (primary CTA), `gray` (neutral), `white` (on dark), `sky` (accent), `neutral-inverted`.

Bento cards: `rounded-2xl`. Light: `bg-white` with the 4-layer bento shadow. Dark: `bg-gray-900` with inset white borders. Badges use sky-100/sky-700 (light) or sky-500/20 + sky-300 (dark), `rounded-md`, `ring-inset`.

| Badge | Background | Text | Border |
|---|---|---|---|
| Beta | `bg-blue-50` | `text-blue-500` | Dashed SVG border |
| Coming soon | `bg-gray-100` | `text-gray-500` | Dashed SVG border |
| Sky accent | `bg-sky-100` | `text-sky-700` | `ring-1 ring-sky-200 ring-inset` |

Inputs: `rounded-md`, `bg-white`, `px-3 py-1.5`, `ring-1 ring-black/10`. Focus ring: `0 0 0 1px color-mix(oklab, black 15%, transparent), 0 0 0 4px color-mix(oklab, black 8%, transparent)`. Error: `ring-red-400`. Disabled: dashed border, `bg-gray-50`, no shadow. Dark inputs: `bg-[#26262B]` with an inset top highlight.

Focus: `outline: 2px solid gray-950` (light) / `white` (dark), `outline-offset: 2px`, via `.outline-focus` and `:focus-visible`. Never suppress focus outlines.

Icons: 16×16 or 20×20 viewBox, stroke-width 1.25–1.5, round caps and joins. Arrow icons: 10×10 filled triangle. Navigation icons are 24px bespoke SVG using `fill="currentColor"`.

## Auth components

Style `<SignIn />`, `<SignUp />`, `<UserButton />`, and the rest through the `appearance` prop, not Tailwind classes on clerk-js DOM. Internal CSS variables use the `--clerk-` prefix.

Pass `appearance={{ variables: { … } }}`.

| Variable | Default (light) | Default (dark) |
|---|---|---|
| colorPrimary | `#2f3037` | `#ffffff` |
| colorBackground | `#ffffff` | `#212126` |
| colorForeground | `#212126` | `#ffffff` |
| colorInput | `#ffffff` | `#26262b` |
| colorInputForeground | `#131316` | `#ffffff` |
| colorPrimaryForeground | `#ffffff` | `#000000` |
| colorDanger | `#ef4444` | `#ef4444` |
| colorSuccess | `#22c543` | `#22c543` |
| colorWarning | `#f36b16` | `#f36b16` |
| colorNeutral | `#000000` | `#ffffff` |
| colorMutedForeground | `#747686` | — |
| fontSize | `0.8125rem` | — |
| borderRadius | `0.375rem` | — |
| spacing | `1rem` | — |

Default component shell shadow: `0 0 0 1px rgb(0 0 0 / 0.06), 0 5px 15px rgb(0 0 0 / 0.08), 0 15px 35px -5px rgb(47 48 55 / 0.2), 0 4px 6px rgb(34 42 53 / 0.04)`. Inner card is white with a `0.5px` `#d9d9de` hairline and a soft 2px ambient shadow.

Use `appearance.elements` for surgical overrides (`cardBox`, `formField`, `socialButtonsBlockButton`, `userButtonPopoverCard`). State suffixes: `__loading`, `__error`, `__open`, `__active`.

| Option | Values |
|---|---|
| elevation | `raised` (default), `flush` |
| logoPlacement | `inside` (default), `outside`, `none` |
| socialButtonsPlacement | `top` (default), `bottom` |
| socialButtonsVariant | `auto` (default), `iconButton`, `blockButton` |

Prebuilt themes from `@clerk/themes`: `dark`, `neobrutalism`, `shadcn`, `shadesOfPurple`.

```js
import { dark } from '@clerk/themes'

<ClerkProvider appearance={{ baseTheme: dark }} />
```

Docs: https://clerk.com/docs/customization/overview

## Logo

Assets: https://clerk.com/brand-assets

The symbol is a three-arc form: an upper arc (`#bab1ff`, purple-300) and a center dot plus lower arc (`#6c47ff`, purple-500). The wordmark fills `#131316` on light backgrounds.

| Variant | Background | Use |
|---|---|---|
| Primary (logotype) | Light / white | Default |
| Light | Dark / purple | Reversed on dark sections |
| Dark (monotone) | White | All-black, reduced-opacity upper arc |
| Social avatar | purple-500 `#6c47ff` fill | Circle or square container |

- Minimum logomark height: 18px.
- Clear space equal to the height of the "k" on all sides.
- Never recolor the logomark outside the provided variants.
- Never place it where contrast falls below 4.5:1.
- Never stretch, rotate, or add shadow or gradient to the logo SVG.
- Symbol-only on small surfaces (favicons, app icons). Logotype when width permits.

## Do and don't

| Do | Don't |
|---|---|
| Use `#6c47ff` as the primary brand anchor | Swap in purple-600/700 as the primary without purpose |
| Sentence case for headings | Title case on regular section headings |
| Layered multi-stop shadows | A single flat `box-shadow` |
| `cubic-bezier(0.33, 1, 0.68, 1)` for UI transitions | Linear or `ease-in` for element entries |
| Spring physics for content swaps and drawers | CSS `transition: all` |
| Purple for CTAs; gray-950 for body in light mode | Purple for body text or decorative paragraph fills |
| `tag-1` for eyebrow labels | Heading styles for section overlines |
| Respect `prefers-reduced-motion` | Animate unconditionally |
| Style auth through the `appearance` API | Tailwind classes on clerk-js DOM |
| Address builders as "you" | Third-person abstract persona voice |
| Oxford commas and numerals | Omitted serial comma or spelled-out numbers |

More: https://clerk.com/ · https://clerk.com/docs · https://clerk.com/brand-assets · https://clerk.com/blog · https://clerk.com/changelog · https://clerk.com/llms.txt
