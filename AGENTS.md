# Frontend Design Studio Kit — Universal AI Agent Instructions (v3.0)

> **When a user points you to this folder and says "use these files as base" / "utilize como base esses arquivos", follow this Structure-First, Media-First, Subtraction-First workflow.**

---

## Core Principle (Learned from Real Design Critiques)
Swapping colors or fonts on the same template skeleton NEVER removes the AI feel. Humans spot AI UI in 0.5 seconds through **predictable SaaS skeletons, 100% CSS-only emptiness, overbuilding, Gen-2 "Claude Beige + Instrument Serif" clichés, and LLM micro-copy**.

---

## Mandatory 4-Phase Workflow

### Phase 1 — Radical Structure & Divergence FIRST (`design-system-architect`)
1. Read `.agents/skills/design-system-architect/SKILL.md`, `references/divergence-techniques.md`, and `molds/structural-archetypes.mold.md`.
2. **Break at least 2 of the 5 basic web reflexes** (never default to `h-16` horizontal topbar + `max-w-6xl mx-auto` + stacked safe boxes). Choose from the **5 Radical Archetypes**:
   - **01 — Kinetic Poster + Vertical Rail** (`writing-mode: vertical-rl`, `12–16vw` variable type, halftone split)
   - **02 — Spatial Workbench / Draggable Pinboard** (freeform draggable objects, bottom OS dock, zero vertical hero)
   - **03 — Tactile Hardware Instrument** (physical chassis, rotary knob, rocker switches, OLED readout)
   - **04 — Editorial Broadsheet + Marginalia** (newspaper masthead, `180px` marginalia gutter, drop-cap, vertical rules)
   - **05 — Brutalist Command Archive** (0px corners, inverted highlight bar, `0ms` keyboard `J`/`K` navigation)
3. Declare **1 Real Media / Tactile Anchor** (real photography, halftone/grain texture, hardware physics, or working app) and **1 Deliberate Opinionated Risk** in `DESIGN_SPEC.md` (`templates/design-spec.template.md`).
4. Pick non-saturated typography & materiality from `references/visual-identities-catalog.md` and `tokens/identities.css` (avoid `Inter` defaults AND avoid the `Instrument Serif` italic beige uniform). Use `tokens/flexoki.css` specifically for reading/docs/knowledge tools.

### Phase 2 — Restraint & Copy Discipline (`anti-slop-taste`)
1. Read `.agents/skills/anti-slop-taste/SKILL.md` and `references/ai-slop-anatomy.md`.
2. Enforce hard bans:
   - NO Gen-1 slop (`#0F172A` + purple/cyan glow, `✨` pills, 3 symmetric icon cards).
   - NO Gen-2 slop (*Claude beige + Instrument Serif italic + terracotta button + toy 4-bar KPI card*).
   - NO middle-dot eyebrows (`CATEGORY · V2.4`).
   - NO binary LLM copy (*"X, not Y"*, *"zero visual noise"*, *"streamline your workflow"*).
   - NO fake micro-chrome (non-functional `⌘K`, decorative `● Online` dots).
3. On revision requests ("make it cleaner"), **preserve the original structural risk** — never drift back to default Tailwind/shadcn cards.

### Phase 3 — Motion Craft (`motion-craft`)
1. Read `.agents/skills/motion-craft/SKILL.md` and import `tokens/motion-tokens.ts`.
2. Keep UI transitions `< 300ms`, use `cubic-bezier(0.23, 1, 0.32, 1)`, never use `ease-in` on entrances, animate GPU-only properties (`transform`, `opacity`), and respect `prefers-reduced-motion`.

### Phase 4 — 40% Subtraction Pass, Slop Detector & Browser Audit
1. **Run `.agents/skills/slop-detector/SKILL.md`:**
   - Execute the mandatory **40% Subtraction Pass** (strip redundant borders, eyebrows, badges, fake chrome, and filler sentences).
   - Score all 12 AI-Slop Signals (`0–24`). **Target `<= 4/24`**. If `>= 9`, reject and redesign the structure.
2. **Run `.agents/skills/ui-quality-audit/SKILL.md`:** Check `references/audit-checklist-62.md` (`P0–P3`) and verify visually in a real browser (`templates/playwright-visual-check.spec.ts`) with real web fonts loaded.

---

## Quick File Map

- **Skills (`.agents/skills/`):** `design-system-architect`, `anti-slop-taste`, `motion-craft`, `slop-detector`, `ui-quality-audit`
- **Molds (`molds/`):** `structural-archetypes.mold.md`, `structural-archetypes.html` (4 live opposite architectures), `dashboard-analytics.mold.md`, `micro-interactions.mold.tsx`, `component-showcase.html`
- **Tokens (`tokens/`):** `identities.css` (5 non-saturated materiality directions), `flexoki.css`, `flexoki.tokens.json`, `tailwind-v4-theme.css`, `motion-tokens.ts`
- **Templates (`templates/`):** `project-brief.template.md`, `design-spec.template.md`, `globals-shadcn-flexoki.css`, `ui-audit-report.template.md`, `playwright-visual-check.spec.ts`
- **References (`references/`):** `divergence-techniques.md`, `ai-slop-anatomy.md`, `visual-identities-catalog.md`, `stack-17-repos.md`, `anti-slop-color-swap.md`, `audit-checklist-62.md`
