/**
 * Motion Craft Tokens — Inspired by Emil Kowalski (animations.dev / Vercel / Linear)
 * Compatible with `motion/react` (Framer Motion) and plain CSS transitions.
 *
 * Core Laws:
 * 1. Keep everyday UI animations under 300ms.
 * 2. Exits are faster than entrances (~65-75% of enter duration).
 * 3. NEVER use `ease-in` for UI entrances (feels sluggish).
 * 4. Animate ONLY compositor-friendly properties (`transform`, `opacity`, `clip-path`).
 * 5. High-frequency actions (100+ times/day, keyboard shortcuts) should have 0ms or instant feedback.
 */

export const EASING = {
  /** Default entrance curve: immediate response, silky deceleration */
  uiOut: [0.23, 1, 0.32, 1] as const,
  /** Moving elements already on screen (tabs, active pills, layout shifts) */
  uiInOut: [0.77, 0, 0.175, 1] as const,
  /** Native-feeling sheets, drawers, and bottom panels */
  drawer: [0.32, 0.72, 0, 1] as const,
  /** Subtle exit curve */
  exit: [0.4, 0, 1, 1] as const,
} as const;

export const CSS_EASING = {
  uiOut: "cubic-bezier(0.23, 1, 0.32, 1)",
  uiInOut: "cubic-bezier(0.77, 0, 0.175, 1)",
  drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
  exit: "cubic-bezier(0.4, 0, 1, 1)",
} as const;

export const DURATION = {
  /** Tactile press feedback (scale 0.97) */
  press: 0.1,
  /** Hover, focus rings, icon swaps */
  micro: 0.15,
  /** Tooltips & lightweight popovers */
  popover: 0.175,
  /** Dropdowns, context menus, accordions */
  menu: 0.22,
  /** Modals, dialogs, side sheets */
  modal: 0.28,
  /** Exit duration for overlays (snappier than entrance) */
  overlayExit: 0.18,
} as const;

export const SPRING = {
  /** Snappy, zero-wobble spring for tabs, segmented controls, and shared layoutId */
  snappy: { type: "spring" as const, stiffness: 500, damping: 38, mass: 0.8 },
  /** Tactile spring for interactive cards and drag-and-drop settle (dnd-kit) */
  tactile: { type: "spring" as const, stiffness: 420, damping: 32, mass: 0.9 },
  /** Gentle spring for drawers/sheets */
  sheet: { type: "spring" as const, stiffness: 340, damping: 34, mass: 1 },
} as const;

export const MOTION_PRESETS = {
  fadeUp: {
    initial: { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 4 },
    transition: { duration: DURATION.menu, ease: EASING.uiOut },
  },
  popover: {
    initial: { opacity: 0, scale: 0.96, y: -4 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.97, y: -2, transition: { duration: DURATION.press, ease: EASING.uiOut } },
    transition: { duration: DURATION.popover, ease: EASING.uiOut },
  },
  modal: {
    initial: { opacity: 0, scale: 0.97, y: 8 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.98, y: 4, transition: { duration: DURATION.overlayExit, ease: EASING.uiOut } },
    transition: { duration: DURATION.modal, ease: EASING.uiOut },
  },
  tactileButton: {
    whileTap: { scale: 0.97 },
    transition: { duration: DURATION.press, ease: EASING.uiOut },
  },
} as const;
