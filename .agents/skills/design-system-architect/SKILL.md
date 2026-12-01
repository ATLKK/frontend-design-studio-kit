---
name: design-system-architect
description: >-
  Generate a cohesive, domain-tailored Design System Specification (palette,
  typography pairing, spacing rhythm, surface hierarchy, and shadcn/Tailwind
  tokens) BEFORE writing any UI code. Grounded in Flexoki 2.0 Ink & Paper
  tokens and UI UX Pro Max principles. Activate whenever starting a new web
  app, landing page, dashboard, or redesign.
---

# Design System Architect Skill

> **Rule #0 — Spec Before Code:** Never jump straight into writing JSX/CSS. Always produce a concise `DESIGN_SPEC.md` (or use `templates/design-spec.template.md`) committing to exact palette tokens, typography pairing, surface hierarchy, and layout rhythm before generating components.

---

## 1. Color System — Default to Flexoki 2.0 Ink & Paper

Unless the user explicitly provides brand colors, **always start from `tokens/flexoki.css` and `tokens/flexoki.tokens.json`**:

### Light Mode (Paper Base)
| Role | Token | Hex | Contrast on Paper | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Canvas | `--bg` (`paper`) | `#FFFCF0` | — | Main background (never `#FFFFFF`) |
| Surface | `--bg-2` (`base-50`) | `#F2F0E5` | — | Cards, sidebars, secondary bands |
| Borders | `--ui` / `--ui-2` / `--ui-3` | `#E6E4D9` / `#DAD8CE` / `#CECDC3` | — | Hairline dividers, hover & active borders |
| Primary Ink | `--tx` (`black`) | `#100F0F` | **18.6:1 AAA** | Headings, body copy |
| Muted Ink | `--tx-2` (`base-600`) | `#6F6E69` | **5.0:1 AA** | Metadata, captions, secondary labels |
| Primary Accent | `--accent` (`orange-600`) | `#BC5215` | **4.7:1 AA** | Primary CTA, focus highlights, KPI numbers |
| Link / Focus | `--link` (`blue-600`) | `#205EA6` | **6.4:1 AA** | Links, focus rings, info banners |
| Success | `--success` (`green-600`) | `#66800B` | **4.4:1 LG** | Validations, positive deltas |
| Warning | `--warning` (`yellow-600`) | `#AD8301` | **3.4:1 LG** | Warnings, pending badges (use dark text on `yellow-50` bg) |
| Danger | `--danger` (`red-600`) | `#AF3029` | **6.2:1 AA** | Form errors, destructive actions |
| Code / Tag | `--info` (`cyan-600`) | `#24837B` | **4.4:1 LG** | Technical tags, code strings, secondary chart line |

### Dark Mode (Ink Black Base)
| Role | Token | Hex | Contrast on Black | Usage |
| :--- | :--- | :--- | :--- | :--- |
| Canvas | `--bg` (`black`) | `#100F0F` | — | Main dark canvas (never `#0F172A` generic blue-slate) |
| Surface | `--bg-2` (`base-950`) | `#1C1B1A` | — | Cards, panels, elevated containers |
| Borders | `--ui` / `--ui-2` / `--ui-3` | `#282726` / `#343331` / `#403E3C` | — | Hairline borders (subtle contrast) |
| Primary Ink | `--tx` (`base-200`) | `#CECDC3` | **12.0:1 AAA** | Eye-friendly warm light ink (never pure `#FFFFFF`) |
| Muted Ink | `--tx-2` (`base-500`) | `#878580` | **5.2:1 AA** | Secondary copy, timestamps |
| Primary Accent | `--accent` (`orange-400`) | `#DA702C` | **5.8:1 AA** | Primary buttons, highlights |
| Semantic Accents | Always step to `-400` in dark mode | Red `#D14D41`, Yellow `#D0A215`, Green `#879A39`, Cyan `#3AA99F`, Blue `#4385BE`, Purple `#8B7EC8`, Magenta `#CE5D97` | All AA+ | Consistent ink luminance across light/dark |

---

## 2. Industry-to-Style Pairing Matrix

Pick ONE coherent visual direction based on the product domain:

| Product Domain | Recommended Aesthetic | Font Pairing (Display + Body + Mono) | Accent Strategy |
| :--- | :--- | :--- | :--- |
| **Developer Tools / Infra / CLI** | Technical Minimalist | `Space Grotesk` + `IBM Plex Sans` + `JetBrains Mono` | Ink Black + Cyan/Orange |
| **Editorial / Content / Docs / AI Writing** | Analog Paper Editorial | `Instrument Serif` + `Plus Jakarta Sans` + `IBM Plex Mono` | Paper `#FFFCF0` + Copper Orange `#BC5215` |
| **SaaS Analytics / Fintech / Ops** | Swiss Precision Grid | `Bricolage Grotesque` or `Satoshi` + `DM Sans` + `JetBrains Mono` (`tabular-nums`) | Neutral Surface + Fountain Blue `#205EA6` |
| **Creative Studio / Portfolio / Brand** | Asymmetric Gallery | `Fraunces` or `Playfair Display` + `Manrope` + `JetBrains Mono` | High-contrast monochrome + single warm accent |
| **Consumer Productivity / Mobile-First** | Soft Tactile Utility | `Plus Jakarta Sans` + `Geist` + `Geist Mono` | Paper / Base-50 + Warm Orange or Olive Green |

> **Hard Rule:** Never pair generic `Inter` + `Inter` with Tailwind default `indigo-500` on pure `#FFFFFF` or `#0F172A`.

---

## 3. Recommended Production Stack (from the 17-Repo Studio)

When generating frontend code, default to this battle-tested stack unless the project dictates otherwise:
1. **Styling & Tokens:** Tailwind CSS v4 + `tokens/flexoki.css` + `templates/globals-shadcn-flexoki.css`
2. **Accessible Primitives:** Radix UI via **shadcn/ui** (copy-owned components, never raw unstyled `<div onClick>`)
3. **Icons:** **Lucide React** (`strokeWidth={1.75}`, consistent `16px` / `18px` / `20px` sizing)
4. **Motion:** **Motion** (`motion/react`) using `tokens/motion-tokens.ts`
5. **Popovers & Positioning:** **Floating UI** (or Radix Popover/Tooltip which wraps it) — zero viewport clipping
6. **Notifications:** **Sonner** (`<Toaster />`) styled with Flexoki surfaces
7. **Drag & Drop:** **dnd kit** for kanban boards and sortable lists
8. **Data Visualization:** **Recharts** styled with Flexoki ink series (`blue`, `orange`, `cyan`, `magenta`, `green`)
9. **Prototyping / Token Sync:** **Penpot** (imports `tokens/flexoki.tokens.json` W3C tokens directly)
10. **Verification:** **Storybook** (isolated states) + **Playwright** (`templates/playwright-visual-check.spec.ts`)

---

## 4. Workflow Checklist

1. Read user requirements (or fill `templates/project-brief.template.md`).
2. Select Taste Dials (`DESIGN_VARIANCE`, `MOTION_INTENSITY`, `VISUAL_DENSITY`) from `anti-slop-taste` skill.
3. Produce `DESIGN_SPEC.md` using `templates/design-spec.template.md`.
4. Wire `tokens/flexoki.css` + `tokens/tailwind-v4-theme.css` (or `templates/globals-shadcn-flexoki.css`) before building components.
5. Hand off to `anti-slop-taste` and `motion-craft` during implementation, and `ui-quality-audit` before final delivery.
