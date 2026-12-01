"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { DURATION, EASING, MOTION_PRESETS, SPRING } from "../tokens/motion-tokens";

/**
 * ============================================================================
 * Micro-Interactions Mold (React + Motion + Lucide + Sonner + Flexoki Tokens)
 * Demonstrates Emil Kowalski craft standards: <300ms timings, custom easing,
 * GPU-only transforms, tactile press feedback, and accessible keyboard focus.
 * ============================================================================
 */

/* ----------------------------------------------------------------------------
   1. Tactile Button — 100ms scale(0.97) press + safe loading state
   ---------------------------------------------------------------------------- */
interface TactileButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
}

export function TactileButton({
  variant = "primary",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: TactileButtonProps) {
  const styles: Record<NonNullable<TactileButtonProps["variant"]>, string> = {
    primary:
      "bg-[var(--accent)] text-[#FFFCF0] hover:bg-[var(--accent-hover)] border border-transparent",
    secondary:
      "bg-[var(--bg-2)] text-[var(--tx)] hover:border-[var(--ui-3)] border border-[var(--ui-2)]",
    ghost:
      "bg-transparent text-[var(--tx-2)] hover:text-[var(--tx)] hover:bg-[var(--bg-2)] border border-transparent",
    danger:
      "bg-[var(--danger)] text-[#FFFCF0] hover:opacity-90 border border-transparent",
  };

  return (
    <motion.button
      whileTap={disabled || loading ? undefined : { scale: 0.97 }}
      transition={{ duration: DURATION.press, ease: EASING.uiOut }}
      disabled={disabled || loading}
      className={[
        "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-[10px] px-4 py-2 text-sm font-medium",
        "transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--link)]",
        "disabled:pointer-events-none disabled:opacity-50 select-none cursor-pointer",
        styles[variant],
        className,
      ].join(" ")}
      {...(props as any)}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </motion.button>
  );
}

/* ----------------------------------------------------------------------------
   2. Segmented Tabs — Shared `layoutId` spring indicator (zero bounce)
   ---------------------------------------------------------------------------- */
interface TabOption<T extends string> {
  value: T;
  label: string;
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  layoutGroup = "studio-segmented-tabs",
}: {
  options: TabOption<T>[];
  value: T;
  onChange: (next: T) => void;
  layoutGroup?: string;
}) {
  return (
    <div
      role="tablist"
      className="inline-flex items-center gap-1 rounded-[10px] border border-[var(--ui)] bg-[var(--bg-2)] p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={[
              "relative rounded-[7px] px-3 py-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--link)]",
              active ? "text-[var(--tx)]" : "text-[var(--tx-2)] hover:text-[var(--tx)]",
            ].join(" ")}
          >
            {active && (
              <motion.span
                layoutId={layoutGroup}
                transition={SPRING.snappy}
                className="absolute inset-0 rounded-[7px] border border-[var(--ui-2)] bg-[var(--bg)] shadow-[var(--shadow-sm)]"
              />
            )}
            <span className="relative z-10">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ----------------------------------------------------------------------------
   3. Craft Modal — Fast entrance (280ms), snappier exit (180ms), Esc close
   ---------------------------------------------------------------------------- */
export function CraftModal({
  open,
  onClose,
  title,
  description,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATION.overlayExit, ease: EASING.uiOut }}
            onClick={onClose}
            className="fixed inset-0 bg-[#100F0F]/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Dialog Surface */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="craft-modal-title"
            {...MOTION_PRESETS.modal}
            className="relative z-10 w-full max-w-md max-h-[85dvh] overflow-y-auto rounded-[14px] border border-[var(--ui-2)] bg-[var(--bg)] p-6 shadow-[var(--shadow-lg)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="craft-modal-title"
                  className="text-lg font-semibold tracking-[-0.02em] text-[var(--tx)]"
                >
                  {title}
                </h2>
                {description && (
                  <p className="mt-1 text-sm text-[var(--tx-2)]">{description}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] text-[var(--tx-2)] hover:bg-[var(--bg-2)] hover:text-[var(--tx)] transition-colors duration-150 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ----------------------------------------------------------------------------
   4. Sonner Copy Helper — Instant tactile confirmation with undo/copy feedback
   ---------------------------------------------------------------------------- */
export function CopyTokenButton({ token, value }: { token: string; value: string }) {
  const [copied, setCopied] = React.useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success(`${token} copiado`, {
      description: value,
      duration: 2200,
    });
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <TactileButton variant="secondary" onClick={handleCopy} className="font-mono text-xs">
      {copied ? <Check className="h-3.5 w-3.5 text-[var(--success)]" /> : null}
      <span>{copied ? "Copiado" : value}</span>
    </TactileButton>
  );
}
