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

export const ANIMATION_CONFIG = {
  durationFastMs: 220,
  durationBaseMs: 320,
  durationSlowMs: 420,
  staggerMs: 65,
  maxStaggerSteps: 8,
  distancePx: 14,
  scrollThreshold: 0.08,
};
