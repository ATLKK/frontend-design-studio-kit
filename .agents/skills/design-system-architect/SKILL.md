---
name: design-system-architect
description: >-
  Design clean, simple, artisanal web interfaces that avoid BOTH AI slop
  (Gen-1 purple/navy & Gen-2 beige/Instrument Serif clichés) AND over-engineered
  experimental gimmicks. Focuses on calm structure, tactile micro-details
  (nested radii, 3-layer elevation, button bevels), and human copy.
---

# Design System Architect Skill (v5.0 — Quiet Artisanal Craft)

> **Philosophy:** Most people don't want a bizarre experimental website. They want a **clean, calm, intuitive interface** where subtle human craft in the small details eliminates the "made by AI" stigma.

---

## 1. Aim for the Sweet Spot (Avoid Both Extremes)
- **Avoid AI Slop:** purple/indigo gradients on `#0F172A`, Gen-2 *"Claude Beige + Instrument Serif italic"* uniform, `·` eyebrows, toy 4-bar KPI cards, fake `● Online` / `⌘K` chrome, and LLM buzzwords.
- **Avoid Experimental Over-Engineering:** weird navigation or gimmicky controls that slow down everyday users.
- **Target Quiet Craft (`references/artisanal-craft-details.md`):** Familiar, effortless structure elevated by:
  1. Mathematically nested border radii (`outerRadius = innerRadius + padding`)
  2. Tactile primary buttons (`inset 0 1px 0 rgba(255,255,255,0.16)` top highlight + subtle contact shadow + `scale(0.985)` press)
  3. 3-layer ambient elevation (`ring + contact + ambient`) instead of crude `shadow-lg`
  4. Calm 2-step surface hierarchy (clean canvas + 1 subtle surface step + hairline `1px` dividers instead of card walls)
  5. Crisp, non-saturated human typography (`Onest`, `Figtree`, `Switzer`, `Schibsted Grotesk`, `Public Sans`, `IBM Plex Sans`, `Newsreader`)

---

## 2. Start Every Project with 3 Simple Decisions (`templates/design-spec.template.md`)

1. **Everyday Pattern (`molds/artisanal-patterns.mold.md`):**
   - **01 — Clean Product Landing** (direct headline, real working product slice, borderless feature pillars)
   - **02 — Calm App / Settings / Dashboard** (quiet sidebar, clean list/table, tactile controls, `tabular-nums`)
   - **03 — Reading / Docs / Editorial** (`60–62ch` measure, calm serif heading, hairline dividers, zero cards)
2. **Palette & Typography (`references/visual-identities-catalog.md`):**
   - Pick a restrained neutral canvas + 1 honest functional accent (or Flexoki `tokens/flexoki.css` for reading/knowledge apps).
   - Load real web fonts (never `Inter` default, never cliché `Instrument Serif` italic).
3. **Subtraction List:** Explicitly ban `·` eyebrows, *"X, não Y"* copy, nested card walls, decorative icons above marketing paragraphs, and fake status indicators.

---

## 3. Production Stack (`references/stack-17-repos.md`)
- Tailwind CSS v4 + semantic variables (`tokens/identities.css` or `tokens/flexoki.css`)
- Radix UI / shadcn/ui (restyled with quiet borders & nested radii)
- Lucide React (functional UI actions only, `strokeWidth={1.6}`)
- Motion (`tokens/motion-tokens.ts` — `< 220ms`, `cubic-bezier(0.23, 1, 0.32, 1)`)
- Floating UI, Sonner, dnd kit, Recharts, Storybook, Playwright
