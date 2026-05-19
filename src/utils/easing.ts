/** Shared easing curves for Framer Motion */
export const EASE_CINEMATIC = [0.16, 1, 0.3, 1] as const;
export const EASE_SMOOTH = [0.25, 0.46, 0.45, 0.94] as const;
export const EASE_DRAMATIC = [0.76, 0, 0.24, 1] as const;

/** Standard animation durations */
export const DURATION = {
  fast: 0.4,
  medium: 0.8,
  slow: 1.4,
  cinematic: 2.0,
} as const;

/** Stagger delay between siblings */
export const STAGGER = 0.08;

/** Standard viewport trigger for scroll animations */
export const VIEWPORT_ONCE = { once: true, margin: "-15%" };

/** Fade-up animation preset */
export const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: DURATION.medium, ease: EASE_CINEMATIC },
  viewport: VIEWPORT_ONCE,
};

/** Fade-in animation preset */
export const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  transition: { duration: DURATION.slow, ease: EASE_SMOOTH },
  viewport: VIEWPORT_ONCE,
};

/** Scale-in animation preset */
export const scaleIn = {
  initial: { opacity: 0, scale: 0.92 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: DURATION.slow, ease: EASE_CINEMATIC },
  viewport: VIEWPORT_ONCE,
};
