/**
 * Master configuration for website animations and smooth scrolling.
 *
 * How to adjust or disable animations:
 * - Set SCROLL_ANIMATIONS_ENABLED = false to disable all animations,
 *   page transitions, scroll reveals, hover transitions, and smooth scrolling.
 * - Adjust timings, easing, and distances in src/styles/variables.css (--anim-*).
 */
export const SCROLL_ANIMATIONS_ENABLED = true;
export const SCROLL_PROGRESS_ENABLED = false;
export const PAGE_TRANSITIONS_ENABLED = true;

/**
 * Whether to honour the device "Reduce motion" / "Remove animations" setting.
 * Many phones switch this on automatically (battery saver, accessibility),
 * which used to disable every animation on mobile. Set to true to respect it.
 */
export const RESPECT_REDUCED_MOTION = false;

// Media query used everywhere instead of '(prefers-reduced-motion: reduce)'.
// 'not all' never matches, so animations always run when the flag is off.
export const REDUCED_MOTION_QUERY = RESPECT_REDUCED_MOTION
  ? '(prefers-reduced-motion: reduce)'
  : 'not all';

/**
 * Keeps the `reduce-motion` class on <html> in sync with REDUCED_MOTION_QUERY.
 * All reduced-motion CSS rules are scoped to `html.reduce-motion`.
 */
export function initReducedMotionClass() {
  if (typeof window === 'undefined' || !window.matchMedia) return;
  const mql = window.matchMedia(REDUCED_MOTION_QUERY);
  const apply = () => document.documentElement.classList.toggle('reduce-motion', mql.matches);
  apply();
  if (mql.addEventListener) mql.addEventListener('change', apply);
  else if (mql.addListener) mql.addListener(apply);
}

export const ANIMATION_CONFIG = {
  durationFastMs: 220,
  durationBaseMs: 320,
  durationSlowMs: 420,
  staggerMs: 65,
  maxStaggerSteps: 8,
  distancePx: 14,
  scrollThreshold: 0.08,
};
