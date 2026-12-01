# Frontend Design Studio Kit — Universal AI Agent Instructions

> **When a user points you to this folder and says "use these files as base" / "utilize como base esses arquivos", follow this workflow strictly.**

---

## Mandatory 4-Phase UI/UX Engineering Workflow

### Phase 1 — Architect Before Coding
1. Read `.agents/skills/design-system-architect/SKILL.md`.
2. Fill or align a concise `DESIGN_SPEC.md` (from `templates/design-spec.template.md`) covering:
   - Aesthetic direction & Taste Dials (`DESIGN_VARIANCE`, `MOTION_INTENSITY`, `VISUAL_DENSITY`)
   - Exact color tokens from `tokens/flexoki.css` (Light `Paper #FFFCF0`, Dark `Black #100F0F`)
   - Typography pairing (Display + Body + Mono with `tabular-nums`)
   - Layout rhythm & surface hierarchy
3. Do NOT start writing UI components until palette tokens (`tokens/flexoki.css` or `templates/globals-shadcn-flexoki.css`) are wired.

### Phase 2 — Anti-Slop Taste & Layout Execution
1. Read `.agents/skills/anti-slop-taste/SKILL.md`.
2. Enforce **zero AI slop**:
   - NEVER use `#FFFFFF` glaring backgrounds, `#0F172A` generic blue-slate dark backgrounds, or purple-to-blue (`#6366F1 -> #A855F7`) gradient clichés. Consult `references/anti-slop-color-swap.md`.
   - NEVER output the cookie-cutter *Centered Hero + AI Pill + 3 Identical Icon Cards + Fake Logo Cloud* layout.
   - Max 1 level of card containment (no cards inside cards inside cards).
   - Use **Lucide** icons (`strokeWidth={1.75}`), NEVER emojis as UI icons.
   - Start from architectural molds in `molds/` (`landing-editorial.mold.md`, `dashboard-analytics.mold.md`).

### Phase 3 — Motion & Micro-Interaction Craft
1. Read `.agents/skills/motion-craft/SKILL.md` and import from `tokens/motion-tokens.ts` (or `molds/micro-interactions.mold.tsx`).
2. Enforce Emil Kowalski motion laws:
   - UI animations stay **under `300ms`**; exits are faster than entrances.
   - Default entrance curve: `cubic-bezier(0.23, 1, 0.32, 1)`. NEVER use `ease-in` for entrances.
   - Animate GPU-composited properties only (`transform`, `opacity`, `clip-path`).
   - Respect `@media (prefers-reduced-motion: reduce)`.
   - Use the curated 17-repo stack (`references/stack-17-repos.md`): Tailwind CSS v4, shadcn/ui (Radix), Lucide, Motion, Floating UI, Sonner, dnd kit, Recharts.

### Phase 4 — Quality Audit & Browser Verification
1. Read `.agents/skills/ui-quality-audit/SKILL.md`.
2. Audit against `references/audit-checklist-62.md` using **P0–P3** severity tiers.
3. Verify visually in a real browser (using `templates/playwright-visual-check.spec.ts` or browser preview) across Desktop (`1440×900`) and Mobile (`390×844`) in both **Light** and **Dark** themes.
4. Resolve all **P0** and **P1** findings before finishing.

---

## Quick File Map

- **Skills (`.agents/skills/`):** `design-system-architect`, `anti-slop-taste`, `motion-craft`, `ui-quality-audit`
- **Tokens (`tokens/`):** `flexoki.css`, `flexoki.tokens.json` (W3C/Penpot), `tailwind-v4-theme.css`, `motion-tokens.ts`
- **Templates (`templates/`):** `project-brief.template.md`, `design-spec.template.md`, `globals-shadcn-flexoki.css`, `ui-audit-report.template.md`, `playwright-visual-check.spec.ts`
- **Molds (`molds/`):** `landing-editorial.mold.md`, `dashboard-analytics.mold.md`, `micro-interactions.mold.tsx`, `component-showcase.html`
- **References (`references/`):** `stack-17-repos.md`, `anti-slop-color-swap.md`, `audit-checklist-62.md`
