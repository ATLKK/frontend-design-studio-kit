---
name: motion-craft
description: >-
  Craft responsive, physically grounded UI animations and micro-interactions
  using Emil Kowalski's design engineering rules (animations.dev / Vercel /
  Linear). Enforces strict timing windows (<300ms), custom cubic-bezier curves,
  compositor-only GPU properties, and purposeful motion. Activate when adding
  transitions, Motion (Framer Motion), Radix overlays, Sonner toasts, or dnd-kit.
---

# Motion Craft Skill

> **Core Philosophy:** Great UI motion is felt, not noticed. It communicates spatial continuity, provides tactile confirmation, and never makes the user wait.

Always import constants from `tokens/motion-tokens.ts` (or use the exact CSS variables from `tokens/tailwind-v4-theme.css`).

---

## 1. Speed Windows (Strict Budgets)

Everyday UI animations MUST stay **under 300ms**:

| Interaction Type | Target Duration | Notes |
| :--- | :--- | :--- |
| **Button press / active feedback** | `100ms – 150ms` | Subtle `scale(0.97)` on `:active` / `whileTap` |
| **Hover / focus / icon swap** | `120ms – 160ms` | Crisp, zero lag |
| **Tooltips & small popovers** | `125ms – 180ms` | Tiny scale (`0.96 -> 1`) + `4px` directional shift |
| **Dropdowns, selects & menus** | `150ms – 220ms` | Origin-aware (`transform-origin` from trigger) |
| **Modals, dialogs & drawers** | `200ms – 280ms` | Slightly more room due to travel distance |
| **Exit animations** | `65% – 75%` of entrance | Exits MUST feel faster than entrances (e.g., enter `260ms`, exit `170ms`) |
| **High-frequency power actions** | `0ms` (no animation) | Keyboard shortcuts (`Cmd+K` arrow nav, typing, toggling 100x/day) must be instantaneous |

---

## 2. Easing Laws (Stop Using Default `ease` & `ease-in`)

Built-in CSS `ease` and `ease-out` are too weak; `ease-in` feels broken on UI entrances.

| Scenario | Exact Curve | Why |
| :--- | :--- | :--- |
| **UI Entrances (Default)** | `cubic-bezier(0.23, 1, 0.32, 1)` | Fast immediate start + silky deceleration = responsive feel |
| **On-Screen Spatial Movement** | `cubic-bezier(0.77, 0, 0.175, 1)` | Smooth acceleration and deceleration for tabs/pills already visible |
| **Sheets & Drawers** | `cubic-bezier(0.32, 0.72, 0, 1)` | Native iOS/macOS-like momentum curve |
| **Spring (Shared `layoutId` / Tabs)** | `stiffness: 500, damping: 38, mass: 0.8` | Zero cartoonish bounce; settles cleanly |

> **Hard Ban:** NEVER use `ease-in` for opening a modal, dropdown, tooltip, or card reveal.

---

## 3. Performance & Compositor Rules (60/120fps)

1. **Animate ONLY GPU-composited properties:** `transform` (`translate`, `scale`, `rotate`), `opacity`, and `clip-path`.
2. **NEVER animate layout properties:** `width`, `height`, `top`, `left`, `margin`, `padding`, `border-width` (causes layout thrashing). Use `transform` or Framer Motion `layout` projection instead.
3. **Avoid heavy animated `filter: blur()`** on large surfaces (keep blur subtle `<= 4px` on small text/popover reveals only if needed).
4. **Always respect `prefers-reduced-motion: reduce`:** Disable travel/scale motion and fall back to instant or minimal opacity fades.

---

## 4. Micro-Interaction Craft Details

- **Origin-Aware Popovers:** Always match `transform-origin` to the Floating UI / Radix placement (`data-side="bottom"` -> `origin-top`, `data-side="top"` -> `origin-bottom`).
- **Tactile Buttons:** Add a subtle `active:scale-[0.97]` with `transition-transform duration-100` so every click has physical weight.
- **No Unmounted Pop-In:** Pair Radix overlays (`Dialog`, `Popover`, `DropdownMenu`) with `AnimatePresence` or CSS `@starting-style` / `data-[state=open]` animations so exits animate cleanly too.
- **Notifications (Sonner):** Keep toasts short, non-blocking, positioned consistently (`bottom-right`), with Flexoki borders and muted descriptions.
- **Drag & Drop (dnd-kit):** Elevate dragged item with subtle scale (`1.02`) + `--shadow-lg` + `cursor-grabbing`; animate drop settle with `SPRING.tactile`.
- **Justify Every Animation:** Before adding motion to any element, ask: *"Does this explain spatial change, confirm user input, or clarify state?"* If the answer is *"just looks cool"* on a repeated workflow, remove it.
