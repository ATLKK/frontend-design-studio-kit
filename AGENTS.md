# Frontend Design Studio Kit — Universal AI Agent Instructions (v5.0)

> **Goal:** Build **clean, simple, intuitive, artisanal** interfaces that quietly break the "made by AI" stigma through small human craft details — without over-complicating everyday frontends.

---

## Mandatory 4-Phase Artisanal Workflow

### Phase 1 — Calm Architecture & Spec (`design-system-architect`)
1. Read `.agents/skills/design-system-architect/SKILL.md`, `references/artisanal-craft-details.md`, and `molds/artisanal-patterns.mold.md`.
2. Choose the matching everyday pattern:
   - **01 — Clean Product Landing** (direct headline, real interactive product slice, borderless hairline columns)
   - **02 — Calm App / Dashboard / Settings** (quiet 2-step surface hierarchy, tactile controls, `tabular-nums`)
   - **03 — Reading / Docs / Editorial** (`60–62ch` measure, clean serif heading, hairline dividers)
3. Fill `templates/design-spec.template.md` selecting clean non-saturated fonts (`Onest`, `Figtree`, `Switzer`, `Schibsted Grotesk`, `Public Sans`, `IBM Plex Sans`, `Newsreader`) and a restrained palette (`tokens/identities.css` or `tokens/flexoki.css`).

### Phase 2 — Quiet Craft Details & Human Copy (`anti-slop-taste`)
1. Read `.agents/skills/anti-slop-taste/SKILL.md` and `references/ai-slop-anatomy.md`.
2. Apply the **8 artisanal details** (`references/artisanal-craft-details.md`):
   - Mathematically nested radii (`outerRadius = innerRadius + padding`)
   - Subtle `inset 0 1px 0 rgba(255,255,255,0.16)` top bevel + `scale(0.985)` press on primary buttons
   - Soft 3-layer shadows (`ring + contact + ambient`) in light mode; translucent rim-light in dark mode
   - Calm 2-step surface hierarchy using `1px` dividers instead of nested cards
3. Ban AI tells: NO purple/indigo glow, NO beige + `Instrument Serif` italic uniform, NO `·` eyebrows, NO *"X, não Y"* copy, NO toy 4-bar KPI cards, NO fake `● Online` / `⌘K` chrome, and NO exaggerated gimmicks.

### Phase 3 — Honest Motion (`motion-craft`)
1. Read `.agents/skills/motion-craft/SKILL.md` and import `tokens/motion-tokens.ts`.
2. Keep everyday UI animations snappy (`100–220ms`, max `< 300ms`), use `cubic-bezier(0.23, 1, 0.32, 1)`, never `ease-in` on entrances, GPU-only properties, and respect `prefers-reduced-motion`.

### Phase 4 — Subtraction Pass, Slop Check & Browser Audit
1. **Run `.agents/skills/slop-detector/SKILL.md`:** Strip 30–40% excess chrome and score **`<= 3/20`**.
2. **Run `.agents/skills/ui-quality-audit/SKILL.md`:** Check `references/audit-checklist-62.md` (`P0–P3`) and verify in a real browser (`templates/playwright-visual-check.spec.ts`).

---

## Quick File Map

- **Skills (`.agents/skills/`):** `design-system-architect`, `anti-slop-taste`, `motion-craft`, `slop-detector`, `ui-quality-audit`
- **Molds (`molds/`):** `artisanal-patterns.mold.md`, `artisanal-showcase.html` (3 clean real-world screens), `dashboard-analytics.mold.md`, `micro-interactions.mold.tsx`, `component-showcase.html`
- **Tokens (`tokens/`):** `identities.css`, `flexoki.css`, `flexoki.tokens.json`, `tailwind-v4-theme.css`, `motion-tokens.ts`
- **Templates (`templates/`):** `project-brief.template.md`, `design-spec.template.md`, `globals-shadcn-flexoki.css`, `ui-audit-report.template.md`, `playwright-visual-check.spec.ts`
- **References (`references/`):** `artisanal-craft-details.md`, `ai-slop-anatomy.md`, `visual-identities-catalog.md`, `stack-17-repos.md`, `anti-slop-color-swap.md`, `audit-checklist-62.md`
