---
name: anti-slop-taste
description: >-
  Enforce commercial design-agency taste, art direction, layout variance, and
  typography discipline so AI-generated UI never looks like generic "AI slop".
  Inspired by Taste Skill (Leonxlnx/taste-skill). Activate during UI layout,
  copywriting, hero sections, component composition, and styling.
---

# Anti-Slop Taste Skill

> **Goal:** Eliminate every visual tell that screams "an LLM generated this in 10 seconds". Build interfaces with deliberate art direction, hierarchy, and restraint.

---

## 1. Taste Dials (Set Per Project)

Before designing any page, pick explicit values (1–10) for these three dials:

- **`DESIGN_VARIANCE` (default: 6)**
  - `1–3` (Enterprise/Admin): Clean predictable grids, scannable tables, minimal asymmetry.
  - `4–7` (Modern SaaS/Product): Asymmetric hero, bento/editorial sections, intentional white space.
  - `8–10` (Editorial/Brand/Portfolio): Bold typographic scale, split screens, magazine pacing, unexpected grid rhythms.
- **`MOTION_INTENSITY` (default: 4)**
  - `1–3`: Strictly functional state transitions only (hover, focus, modal enter/exit).
  - `4–6`: Crisp micro-interactions, shared `layoutId` active tabs, subtle scroll reveals.
  - `7–10`: Expressive hero choreography and interactive demos (still respecting `prefers-reduced-motion` and `< 300ms` UI controls).
- **`VISUAL_DENSITY` (default: 5)**
  - `1–3`: Airy editorial breathing room (`py-24` sections, wide margins, 1 focal point per viewport).
  - `4–6`: Balanced SaaS clarity (`p-5`/`p-6` cards, clear 8px spacing scale).
  - `7–10`: Information-dense pro tools (Linear/Bloomberg style: compact `12px–14px` data rows, tabular numbers, hairline borders).

---

## 2. Hard Bans — Zero "AI Slop" Tropes

NEVER output any of the following clichés unless explicitly requested by the user:

1. **Color Clichés:**
   - NO purple-to-blue (`#6366F1` -> `#A855F7` -> `#06B6D4`) glowing gradients on dark navy `#0F172A`.
   - NO neon glow borders around every card.
   - NO pure `#FFFFFF` glaring backgrounds or `#000000` harsh black text — use Flexoki `Paper #FFFCF0` and `Black #100F0F`.
   - Follow `references/anti-slop-color-swap.md` for every semantic color.
2. **Layout Clichés:**
   - NO cookie-cutter formula: *Centered Hero + Floating Pill Badge ("✨ Powered by AI") + 3 Identical Icon-Top Feature Cards + Fake Logo Cloud + Centered CTA Box*.
   - NO "cards inside cards inside cards" (nested bordered boxes). Max 1 level of card containment; use spacing, hairline dividers (`1px solid var(--ui)`), and typography for inner hierarchy.
   - NO symmetric 3-column walls of identical 2-sentence filler cards when an asymmetric 2-column split, interactive preview, or structured table tells the story better.
3. **Copy & Asset Clichés:**
   - NO fake testimonials from *"Jane Doe, CEO at TechCorp"* or *"John Smith, Acme Inc."*
   - NO buzzword soup (*"Revolutionize your workflow with next-gen AI synergy"*). Write crisp, concrete, human product copy.
   - NO emoji bullets (`🚀`, `✨`, `🔥`) in UI headings or feature cards — use **Lucide** icons with consistent `strokeWidth={1.75}`.

---

## 3. Typography Discipline

1. **Clear Role Separation:**
   - **Display / Headlines:** Tight letter-spacing (`-0.025em` to `-0.04em`), tight line-height (`1.05`–`1.15`), distinct display typeface or heavy weight contrast.
   - **Body Copy:** Comfortable reading line-height (`1.55`–`1.65`), constrained measure (`55ch`–`68ch` max width for prose — never full-bleed 1200px wide paragraphs).
   - **Eyebrows / Labels / Metadata:** `11px–12px`, uppercase or mono, deliberate tracking (`0.06em`–`0.1em`), `--tx-2` muted ink.
   - **Numbers / KPIs / Tables:** ALWAYS apply `font-variant-numeric: tabular-nums` so numbers align vertically and don't jitter on update.
2. **Hierarchy Contrast:** Limit to **4–5 font sizes per page** with unmistakable steps (e.g., `12px`, `14px`, `16px`, `24px`, `44px–60px`), rather than 9 slightly different sizes (`13px, 14px, 15px, 17px, 19px...`).

---

## 4. Surface & Elevation Restraint

- Prefer **tonal surface shifts** (`--bg` Paper -> `--bg-2` Base-50) + **1px hairline borders** (`--ui`) over thick borders or muddy drop shadows.
- Reserve elevated shadows (`--shadow-md`, `--shadow-lg`) strictly for floating layers: popovers, dropdowns, modals, and toasts.
- Maintain a strict **4px / 8px spatial grid** (`4, 8, 12, 16, 20, 24, 32, 48, 64, 96`). Never mix arbitrary random margins (`13px`, `27px`, `38px`).

---

## 5. Pre-Flight Taste Check (Before Finishing Any UI)

Ask yourself before handing code back:
- [ ] Does the first screen have **one unmistakable visual focal point** and real product substance (not generic filler)?
- [ ] Did I use at most **1 primary accent color** (`--accent`) for primary CTAs, keeping other colors strictly semantic?
- [ ] If I squint at the page, is the typographic hierarchy immediately readable without relying on boxes around everything?
- [ ] Are dark mode AND light mode equally intentional (using Flexoki `-600` in light and `-400` in dark)?
