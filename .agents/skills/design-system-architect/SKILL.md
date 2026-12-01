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

### Decision 1 — Pick a Structural Archetype (from `molds/structural-archetypes.mold.md`)
NEVER default to *"2-col hero + eyebrow + 2 buttons + right card + 4-col bar"*. Pick ONE structurally distinct architecture:
1. **Full-Bleed Media / Photographic Story:** Real photography or bespoke visual fills 65–100% of the first viewport; minimal unboxed typography layered cleanly; zero cards above the fold.
2. **Zero-Card Typographic Index:** No rounded cards, no shadows, no icon grids — stark numbered rows, full-width horizontal rules, oversized display type, hover previews, massive negative space.
3. **Tool-First Live Canvas:** Zero marketing pitch above the fold — the user lands directly inside a real, usable interactive workspace/tool (filters, live data, real controls).
4. **Broken Editorial Spread:** Asymmetric magazine pacing (`140px–180px` desktop section breaks), media bleeding past the container edge, varied block heights, zero symmetric 3-column feature walls.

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
