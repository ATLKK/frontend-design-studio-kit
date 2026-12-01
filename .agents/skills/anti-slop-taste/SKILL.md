---
name: anti-slop-taste
description: >-
  Enforce real human editorial restraint, genuine whitespace, non-formulaic
  copy, and authentic layout pacing. Prevents overbuilding, symmetric laziness,
  default shadcn/Tailwind look, and both Gen-1 and Gen-2 AI slop. Activate
  during layout, copywriting, and styling.
---

# Anti-Slop Taste Skill (v3.0 — Restraint & Specificity)

> **Principle:** Human craft is defined more by **what you leave out** than by what you cram onto the screen.

---

## 1. Taste Dials (Set Explicitly Per Project)

- **`STRUCTURAL_BOLDNESS` (1–10):**
  - `1–3` (Dense Pro Software): Calm, predictable utility grids (tables, sidebars, fast keyboard flows).
  - `4–7` (Modern Brand / SaaS): Clear asymmetry, varied section pacing, strong focal anchor.
  - `8–10` (Editorial / Studio / Cultural): Edge-bleeding media, oversized unboxed typography, zero-card composition.
- **`WHITESPACE_GENEROSITY` (1–10):**
  - `1–3` (Pro Dashboard): Compact `12–16px` gaps, high information density.
  - `4–6` (Balanced Product): `96–128px` between major sections.
  - `7–10` (Editorial / Brand): `140–200px` desktop vertical breaks; whole bands dedicated to a single focal statement or visual.
- **`CHROME_RESTRAINT` (1–10, default: 8):**
  - Higher = fewer boxes, fewer borders, fewer badges, fewer icons. Default to **removing borders** unless containment is functionally required.

---

## 2. Hard Bans (Gen-1 + Gen-2 + Copy Tells)

### Visual Bans
1. **NO Gen-1 Slop:** `#0F172A` + violet/cyan gradients, `✨` pills, 3 symmetric icon-top cards, glassmorphism glow blobs.
2. **NO Gen-2 "Claude Beige" Uniform:** Never default to beige/cream + `Instrument Serif` with 1 italicized word + terracotta button + lonely rounded KPI card with 4 toy bars.
3. **NO Default shadcn Marketing Look:** shadcn/ui is for accessible interactive mechanics (dialogs, selects, tables) — NEVER ship raw default shadcn card walls as a brand landing page.
4. **NO Decorative Micro-Chrome:** Ban fake `● Online` dots, fake `⌘K` pills on marketing pages, redundant pill chips on every item, and decorative specs nobody asked for.
5. **NO 100% CSS-Only Marketing Pages:** Always integrate real photography, bespoke artwork, video, or authentic live product UI.

### Copywriting & Typography Bans
1. **NO Middle-Dot Eyebrows (`·` / `•`):** Ban `FEATURE · V2.4`, `STUDIO · EDITION 01` headers. Just write the actual title or real contextual label (e.g., a real date or chapter number).
2. **NO Binary LLM Antithesis ("X, not Y"):** Ban *"Built for speed, not complexity"*, *"In 11 minutes, not 3 days"*, *"Clarity, not noise"*.
3. **NO Empty SaaS Buzzwords:** Ban *"revolucione"*, *"escale seu fluxo"*, *"zero ruído visual"*, *"tudo em um só lugar"*, *"next-gen"*, *"seamless"*. Write concrete nouns, real mechanics, and plain verbs.
4. **NO Uniform Timid Scale:** Display headings must create clear scale contrast (`3.5×–6×` over body size on editorial/landing pages), with tight optical tracking (`-0.03em` to `-0.045em`).

---

## 3. Anti-Iteration-Drift Rule

When the user asks to *"improve"*, *"polish"*, or *"clean up"* an interface:
- **DO NOT** revert back to symmetric cards, centered heroes, or generic borders.
- **DO** sharpen alignment, tighten real copy, improve media framing, remove unnecessary chrome, and preserve the page's signature structural risk.
