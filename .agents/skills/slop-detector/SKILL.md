---
name: slop-detector
description: >-
  Adversarial "Design Turing Test" skill that critically detects WHY an
  interface still feels AI-generated — catching BOTH Gen-1 AI slop (purple/navy
  neon gradients) AND Gen-2 AI slop (cream paper + mono V2.4 eyebrow + timid
  KPI card with toy bars). Activate before finalizing any design, whenever a
  mockup feels generic, or when auditing screenshots/pages.
---

# AI Slop Detector — Design Turing Test Skill

> **Premise:** Swapping purple for Flexoki cream is NOT enough. By 2025–2026, "cream paper + terracotta button + monospace `V2.4` eyebrow + timid right-side KPI card with 4 colored bars" **became Gen-2 AI Slop**. Real human design has *point of view, material craft, typographic tension, and lived-in specificity*.

Whenever you design, review, or look at a screenshot of a UI, run this **Adversarial Slop Interrogation** BEFORE showing it to the user.

---

## 1. The 10 Signals That Instantly Expose an AI-Generated UI

Score each signal `0` (human craft) to `2` (obvious AI tell). **Total max = 20.**
- **`0–3`:** Passes as senior human studio work.
- **`4–7`:** Acceptable draft — requires a targeted craft pass.
- **`8+`:** **REJECT AND REDESIGN.** It looks like AI slop.

| # | AI Slop Signal | How to Spot It (Gen-1 & Gen-2) | How Human Designers Fix It |
| :-: | :--- | :--- | :--- |
| **01** | **Timid Typographic Scale** | Heading is only `1.4x–1.8x` bigger than body (`18px–24px` title over `14px` text) in the exact same default sans font. | Create unmistakable tension: `3.5x–5x` scale ratio (`56px–76px` display vs `15px` body), mix weights (`300` light display or `italic` serif accent), tighten tracking (`-0.035em`), use an expressive foundry font (`Instrument Serif`, `Syne`, `Bricolage Grotesque`, `Editorial New`, `Geist`, `Satoshi`, `Cabinet Grotesk`). |
| **02** | **The "Mono Eyebrow + Title + 2 Buttons + Fake KPI Card" Formula** | `FEATURE · V2.4` in uppercase mono, 1-line title, 1-line subtitle, solid button + ghost button on the left; a lonely rounded box with `R$ 84.210`, `+12,4%`, and 4 rectangular toy bars on the right. | Break the template! Show real UI chrome (a cropped interactive table, real invoice rows, real avatar/photo, editorial full-bleed canvas, oversized typographic poster, or tactile hardware-inspired control). Never draw "toy bar charts" made of 4 colored `<div>` blocks. |
| **03** | **Uniform "Safe" Boxes Everywhere** | Every block has `rounded-xl`, `p-6`, `border`, and identical visual weight — looks like LEGO bricks stacked by a script. | Vary rhythm and containment: bleed an element to the grid edge, let text sit directly on the canvas with hairline rules (`border-t`), contrast a dense technical panel against generous open negative space. |
| **04** | **Toy / Fake Data Viz & Empty Decoration** | 4 static colored rectangles pretending to be a chart, placeholder sparks without axes/labels, or decorative badges (`Contraste AAA · 18.6:1`) that no real user cares about. | Every visual element must carry **real product meaning**: realistic timestamps, actual customer/item names, real units, subtle gridlines, hover tooltips, or genuine photography/vector artwork. |
| **05** | **Flat "HTML Wireframe" Materiality** | Solid flat hex fills + 1px flat border + zero tactile light/depth cues, making buttons and cards feel like unstyled CSS prototypes. | Add intentional materiality matching the chosen identity: subtle inner top highlight (`inset 0 1px 0 rgba(255,255,255,0.18)`), multi-layered soft ambient shadows, subtle paper/noise grain (`2–3%` opacity), crisp 0px brutalist rules, or tactile recessed inputs. |
| **06** | **One-Size-Fits-All Palette & "Dribbblization"** | Using the exact same cream + orange, dark navy + indigo, or glossy Dribbble mockup clichés regardless of whether it's a fintech, fashion brand, music app, or developer CLI. | Match one of the 6 **Visual Identity Worlds** (`references/visual-identities-catalog.md`) to the domain and ground components in real production usability rather than conceptual Dribbble templates. |
| **07** | **Default "Bootstrap/Tailwind" Button Pairs** | A chunky pill/rounded primary button glued next to a slightly gray bordered button with `gap-2` on every single hero. | Explore real studio patterns: inline text-link with animated arrow (`->`), command-input CTA (`Enter email + Join`), full-width tactile pill with keycap hint (`⌘K`), or stark black/white high-contrast action. |
| **08** | **Zero Visual Anchor / No Imagery** | 100% colored rectangles and text — no photography, no real product UI screenshot, no bespoke SVG geometry, no human faces or artifacts. | Anchor every landing page with at least ONE rich visual artifact: a detailed realistic product mockup, curated editorial photography, architectural vector diagram, or interactive live canvas. |
| **09** | **LLM Copywriting Cadence** | Phrases like *"sem ruído visual"*, *"escale seu fluxo"*, *"revolucione"*, *"tudo em um só lugar"*, *"rápido, moderno e seguro"*, or symmetric 3-word bullet points. | Write specific, opinionated, domain-native copy with real numbers and concrete nouns (e.g., *"Fechamento mensal em 11 minutos, não 3 dias"*). |
| **10** | **Symmetric Auto-Grid Laziness** | Equal-width `grid-cols-3` or `grid-cols-2` where every slot has the exact same height, padding, icon size, and 2-line caption. | Use editorial pacing: asymmetric splits (`5/7`, `4/8`, `3/5/4`), varied heights, sticky scroll storytelling, or full-bleed typographic bands alternating with compact structured rows. |

---

## 2. Mandatory Self-Critique Protocol (Before Showing Output)

Whenever you finish a first draft of any UI (HTML, React, Tailwind, or Figma/Penpot spec), **STOP and write a 5-line private critique**:

1. **First-Glance Gut Check:** *"If I saw this on X/LinkedIn, would I immediately think 'Claude/Gemini generated this'?"* (Be brutally honest.)
2. **Slop Score (`0–20`):** List the top 3 signals triggered from the table above.
3. **Production Reality Check:** Ask *"Does this look like a real, lived-in product built by a sharp human team (like Stripe Press, Linear, Aesop, or Teenage Engineering), or a generic Dribbble/AI mockup?"* Identify the 3 exact gaps (usually: typography scale/voice, real UI substance vs toy boxes, materiality/lighting, or bold negative space).
4. **Surgical Upgrade:** Fix the top 3 tells directly in code before showing the result to the user.
5. **Visual Proof:** Inspect the rendered result in a real browser (with real web fonts loaded!) — NEVER judge typography from a fallback system-font wireframe.
