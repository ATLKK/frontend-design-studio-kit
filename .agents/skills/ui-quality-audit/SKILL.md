---
name: ui-quality-audit
description: >-
  Audit and polish any existing or newly generated web interface across 62
  deterministic UI/UX craft criteria (accessibility, Flexoki token compliance,
  layout integrity, typography, responsiveness, and motion hygiene) using P0-P3
  severity tiers, plus real-browser verification with Playwright and Storybook.
  Inspired by Impeccable (pbakaus/impeccable).
---

# UI Quality Audit Skill

> **Rule:** Never declare a frontend task "done" after just compiling. Audit the code against `references/audit-checklist-62.md` AND verify the rendered page visually in a real browser (Playwright or built-in browser) at Desktop (`1440x900`) and Mobile (`390x844`), in both Light and Dark themes.

---

## 1. Severity Tiers (Impeccable Standard)

Classify every finding strictly into one of four tiers:

- **P0 — Blocking:** Broken layout, unusable control, horizontal overflow blocking content, invisible text, JS runtime error, inaccessible primary flow. **Fix immediately.**
- **P1 — Major:** WCAG AA contrast violation (`< 4.5:1` body text, `< 3:1` large text/UI), missing keyboard focus ring, touch target `< 44x44px` on mobile, hardcoded off-palette colors breaking dark mode. **Fix before release.**
- **P2 — Minor:** Inconsistent spacing rhythm, minor misalignment, missing `tabular-nums` on KPIs, overly slow animation (`> 300ms`), suboptimal empty/loading state. **Fix in polish pass.**
- **P3 — Polish:** Micro-copy tightening, subtle optical alignment, nicer hover state, refined hairline border contrast. **Apply when time allows.**

---

## 2. Audit Dimensions (Full 62 Rules in `references/audit-checklist-62.md`)

Inspect in this exact order:
1. **Accessibility & Contrast (Rules 01–14):** WCAG AA ratios, semantic landmarks, heading order (`h1` -> `h2` -> `h3`), visible `:focus-visible`, `44x44px` mobile targets, `aria-label` on icon-only buttons, `prefers-reduced-motion`.
2. **Design System & Color Hygiene (Rules 15–24):** Zero hardcoded raw hexes outside token files, zero AI-slop neon swaps, Light (`-600`) & Dark (`-400`) parity, single primary accent discipline.
3. **Layout, Spacing & Responsive Integrity (Rules 25–36):** Zero horizontal scroll at `390px`, max 1 level of card nesting, consistent 4/8px spacing scale, graceful long-text truncation (`min-w-0`, `truncate`/`line-clamp`), sticky headers not overlapping anchors.
4. **Typography & Readability (Rules 37–46):** Prose measure `55–68ch`, `tabular-nums` on metrics/tables, crisp display tracking, no orphan tiny text (`< 12px` for readable UI), clear visual hierarchy.
5. **Interaction, Motion & States (Rules 47–56):** All `< 300ms`, zero `ease-in` entrances, compositor-only animation, real loading/empty/error states, Floating UI collision boundaries, tactile press feedback.
6. **Code & Verification Integrity (Rules 57–62):** Real icons (Lucide) instead of emojis, zero console errors/warnings, Storybook stories for complex components, Playwright visual check passing.

---

## 3. Remediation Commands (Mental Modes)

When fixing issues after an audit, apply targeted passes instead of rewriting everything blindly:
- **`polish`**: Tighten alignment, spacing scale, optical icon centering, empty/loading states.
- **`quieter`**: Remove excess borders, drop shadows, redundant badges, and competing accents.
- **`bolder`**: Increase display/body contrast, sharpen the single focal point, improve CTA clarity.
- **`colorize`**: Replace generic Tailwind slate/indigo/red with semantic Flexoki tokens (`--bg`, `--bg-2`, `--ui`, `--accent`, etc.).
- **`typeset`**: Fix heading scale, line-height, line-length (`max-w-prose`), and `tabular-nums`.

---

## 4. Browser Verification Protocol

1. Run `templates/playwright-visual-check.spec.ts` (or inspect with the browser tool) at:
   - Desktop Light (`1440x900`)
   - Desktop Dark (`1440x900`)
   - Mobile Light (`390x844`)
2. Assert programmatically:
   - `document.documentElement.scrollWidth <= window.innerWidth` (zero horizontal overflow)
   - Zero uncaught `pageerror` or `console.error`
   - All images loaded (`naturalWidth > 0`)
   - Interactive controls reachable via `Tab` key
3. Output findings using `templates/ui-audit-report.template.md` and resolve all P0 and P1 items before finishing.
