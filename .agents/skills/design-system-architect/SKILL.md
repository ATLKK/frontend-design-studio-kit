---
name: design-system-architect
description: >-
  Architect a genuinely original UI from Structure and Real Media FIRST —
  before picking fonts or colors. Prevents skin-swapping generic skeletons and
  avoids both Gen-1 (purple/navy) and Gen-2 (Claude beige + Instrument Serif)
  AI slop. Activate whenever starting a new site, app, or redesign.
---

# Design System Architect Skill (v3.0 — Structure & Media First)

> **Rule #0 — Structure & Substance Before Palette:** Color palettes and font swaps do NOT cure AI slop. Always decide (1) **Structural Archetype**, (2) **Real Media / Product Anchor**, and (3) **Deliberate Brand Risk** BEFORE touching colors or CSS variables.

---

## 1. Mandatory 4-Decision Spec (`templates/design-spec.template.md`)

Never jump straight to code. Lock these 4 decisions first:

### Decision 1 — Break Basic Web Reflexes (`references/divergence-techniques.md` + `molds/structural-archetypes.mold.md`)
NEVER default to *"horizontal `h-16` topbar + `max-w-6xl mx-auto` + stacked rectangular cards"*. Break at least **2 of the 5 basic template reflexes** (navigation geometry, spatial model, physical materiality, extreme typographic scale, meaningful tactile interaction) by picking ONE radically distinct archetype:
1. **Kinetic Poster + Vertical Rail:** Rotated `writing-mode: vertical-rl` edge nav, `12vw–16vw` cursor-reactive variable typography, halftone artwork split, zero horizontal topbar.
2. **Spatial Workbench / Draggable Pinboard:** Freeform interactive canvas where artifacts can be dragged, stacked, and inspected over a drafting grid with a bottom OS dock.
3. **Tactile Hardware Instrument:** Molded physical chassis, recessed dot-matrix display, interactive rotary dials and physical rocker switches (Dieter Rams / Teenage Engineering feel).
4. **Editorial Broadsheet with Marginalia Gutter:** Real newspaper masthead, `180px` outer marginalia footnote gutter, vertical column rules, oversized drop-cap, halftone imagery.
5. **Brutalist Hypertext Command Archive:** Zero rounded corners, stark inverted selection bar, instant `0ms` keyboard navigation (`J`/`K`/`Enter`) + live inspector.

### Decision 2 — Define the Real Media Anchor (Ban "100% CSS-Only Pages")
Specify what anchors the page visually outside of CSS rectangles and Lucide icons:
- Real art-directed photography (with consistent lighting, aspect ratio, and framing)
- Bespoke custom SVG illustration / architectural diagram / interactive WebGL or Canvas visual
- Real detailed product interface (actual workflows, not fake 4-bar toy KPI boxes)

### Decision 3 — Select Typography & Visual Direction (`references/visual-identities-catalog.md`)
- Choose a **non-saturated font pairing** (avoid `Inter` defaults AND avoid the 2025–2026 `Instrument Serif` italic monoculture!).
- Select palette & materiality matching the business domain — NOT one default theme for everything.
- Use Flexoki (`tokens/flexoki.css`) **specifically** when warm analog paper/ink fits the product (reading, writing, docs, knowledge apps), NOT blindly for every brand.

### Decision 4 — Declare 1 Deliberate Opinionated Risk + Subtraction List
- **Opinionated Risk:** Name ONE visual decision that breaks statistical averaging (e.g., *"navigation pinned vertically on the left edge"*, *"zero bordered cards anywhere on the landing page"*, *"monochrome black/white with one harsh red utility line"*, *"full-bleed 90dvh photograph with bottom-left 14px caption"*).
- **Explicit Ban List for this project:** e.g., *"Zero `·` eyebrows, zero `X, not Y` copy, zero decorative `⌘K`, zero 3-card grids."*

---

## 2. Production Stack (from `references/stack-17-repos.md`)

- **Styling:** Tailwind CSS v4 + semantic CSS variables (`tokens/identities.css` or `tokens/flexoki.css`)
- **Accessible Primitives:** Radix UI / shadcn/ui — **heavily restyled** (never ship default shadcn look on marketing pages!)
- **Icons:** Lucide React (`strokeWidth={1.5}` or `1.75`) — used sparingly for real UI actions, NEVER as decorative boxes above marketing paragraphs
- **Motion:** Motion (`motion/react`) + `tokens/motion-tokens.ts` (`< 300ms`, `cubic-bezier(0.23, 1, 0.32, 1)`)
- **Controls:** Floating UI, Sonner, dnd kit, Recharts (real labeled axes & tooltips — never toy bars)
- **Verification:** Storybook + Playwright (`templates/playwright-visual-check.spec.ts`)
