# Frontend Design Studio Kit — Universal AI Agent Instructions (v2.0)

> **When a user points you to this folder and says "use these files as base" / "utilize como base esses arquivos", follow this 4-phase engineering & art-direction workflow strictly.**

---

## Mandatory 4-Phase Anti-Slop Studio Workflow

### Phase 1 — Choose Identity World & Architect Before Coding
1. Read `.agents/skills/design-system-architect/SKILL.md` AND `references/visual-identities-catalog.md`.
2. **Do NOT force one palette (not even Flexoki!) onto every project.** Pick the right visual identity world from `tokens/identities.css`:
   - `swiss` (Swiss Print & Editorial — `Instrument Serif` + `Hanken Grotesk`, 0–2px corners, hairlines)
   - `instrument` (Dark Precision — Linear/Raycast, `Geist`/`Satoshi`, obsidian + rim-light)
   - `tactile` (Soft Consumer — Apple/Airbnb/Superhuman, `Bricolage Grotesque` + `DM Sans`, 3-layer shadows)
   - `industrial` (Neo-Brutalist Hardware — Teenage Engineering, `Space Grotesk`, 1.5px rules, hard offset)
   - `luxury` (Organic Boutique Serif — Aesop/Architecture, `Cormorant Garamond`, travertine, pills)
   - `flexoki` (Warm Analog Ink — Notes/Docs/Reading, full Flexoki 2.0 in `tokens/flexoki.css`)
3. Fill `templates/design-spec.template.md` (`DESIGN_SPEC.md`) committing to **real loaded web fonts** (Google Fonts / Fontshare — never system fallback sans or timid `18px` headings) BEFORE writing UI components.

### Phase 2 — Anti-Slop Taste & Layout Execution
1. Read `.agents/skills/anti-slop-taste/SKILL.md` and `references/ai-slop-anatomy.md`.
2. Ban **BOTH** generations of AI slop (and Dribbble template clichés):
   - **Gen-1 Slop:** purple/indigo gradients on `#0F172A`, `✨ Powered by AI` pills, 3 symmetric icon cards, fake testimonials.
   - **Gen-2 Slop:** generic cream + terracotta + uppercase mono `V2.4` eyebrow + timid title + 2 standard buttons + fake KPI card with 4 colored rectangular toy bars.
3. Anchor every hero/page with **real product substance** (detailed interactive rows/tables, real photography, bespoke diagrams, or live controls).

### Phase 3 — Motion & Micro-Interaction Craft
1. Read `.agents/skills/motion-craft/SKILL.md` and import from `tokens/motion-tokens.ts` (or `molds/micro-interactions.mold.tsx`).
2. Keep everyday UI transitions `< 300ms`, use `cubic-bezier(0.23, 1, 0.32, 1)`, never use `ease-in` on entrances, animate GPU properties only (`transform`, `opacity`), and respect `prefers-reduced-motion`.

### Phase 4 — Adversarial Design Turing Test & Browser Audit
1. **Run `.agents/skills/slop-detector/SKILL.md` FIRST:** Score the interface on the 10 AI-Slop Signals (`0–20`). If score `>= 8`, **reject and redesign** before presenting to the user. Target `<= 3/20`.
2. **Run `.agents/skills/ui-quality-audit/SKILL.md`:** Audit against `references/audit-checklist-62.md` (`P0–P3`) and verify visually in a real browser (`templates/playwright-visual-check.spec.ts`) at Desktop (`1440×900`) and Mobile (`390×844`) with real web fonts loaded.

---

## Quick File Map

- **Skills (`.agents/skills/`):**
  - `design-system-architect` (Design Spec + 6 Visual Identities + Typography)
  - `anti-slop-taste` (Taste Dials + Anti-Slop composition rules)
  - `motion-craft` (Emil Kowalski easing curves & `<300ms` timing)
  - `slop-detector` (Adversarial Design Turing Test catching Gen-1 & Gen-2 AI slop)
  - `ui-quality-audit` (62-rule P0–P3 audit + Playwright verification)
- **Tokens (`tokens/`):** `identities.css` (6 worlds), `flexoki.css`, `flexoki.tokens.json`, `tailwind-v4-theme.css`, `motion-tokens.ts`
- **Templates (`templates/`):** `project-brief.template.md`, `design-spec.template.md`, `globals-shadcn-flexoki.css`, `ui-audit-report.template.md`, `playwright-visual-check.spec.ts`
- **Molds (`molds/`):** `identities-playground.html`, `landing-editorial.mold.md`, `dashboard-analytics.mold.md`, `micro-interactions.mold.tsx`, `component-showcase.html`
- **References (`references/`):** `visual-identities-catalog.md`, `ai-slop-anatomy.md`, `stack-17-repos.md`, `anti-slop-color-swap.md`, `audit-checklist-62.md`
