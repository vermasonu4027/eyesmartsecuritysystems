/**
 * Motion tokens. Mirrored as CSS variables in globals.css (@theme) so CSS and JS agree.
 * Crisp and trustworthy: short durations, no springs or bounce.
 */
export const duration = {
  fast: 0.12,
  base: 0.2,
  slow: 0.32,
} as const;

export const ease = {
  out: [0.2, 0.8, 0.2, 1],
  inOut: [0.65, 0, 0.35, 1],
} as const;

/** Desktop gets the expressive tier; phones stay CSS-only (no framer feature bundle). */
export const DESKTOP_MOTION_QUERY =
  "(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)";

/** Max stagger step and total, per the motion budget. */
export const STAGGER_STEP = 0.06;
export const STAGGER_MAX = 0.3;
