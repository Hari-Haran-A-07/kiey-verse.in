/** Animation constants and reusable motion variants for Framer Motion */

import type { Variants } from 'framer-motion';

/** Standard easing curves */
export const EASINGS = {
  easeOut: [0.16, 1, 0.3, 1] as const,
  easeInOut: [0.65, 0, 0.35, 1] as const,
  spring: { type: 'spring', stiffness: 300, damping: 30 } as const,
  smooth: { type: 'spring', stiffness: 200, damping: 25 } as const,
} as const;

/** Standard transition durations (in seconds) */
export const DURATIONS = {
  fast: 0.2,
  normal: 0.4,
  slow: 0.6,
  xSlow: 0.8,
} as const;

/** Stagger delay for child elements */
export const STAGGER = {
  fast: 0.03,
  normal: 0.06,
  slow: 0.1,
} as const;

/** Fade in from bottom */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATIONS.slow, ease: EASINGS.easeOut },
  },
};

/** Fade in from left */
export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATIONS.slow, ease: EASINGS.easeOut },
  },
};

/** Fade in from right */
export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: DURATIONS.slow, ease: EASINGS.easeOut },
  },
};

/** Scale up on enter */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: DURATIONS.slow, ease: EASINGS.easeOut },
  },
};

/** Container with staggered children */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER.normal,
      delayChildren: 0.1,
    },
  },
};

/** Stagger children items */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATIONS.normal, ease: EASINGS.easeOut },
  },
};

/** Blur in text reveal */
export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: DURATIONS.slow },
  },
};

/** Viewport trigger defaults for scroll-based animations */
export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
  margin: '-50px',
} as const;
