/**
 * Shared motion language — one easing curve, consistent durations, and viewport
 * triggers so scroll reveals feel designed (not random defaults).
 */
export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const motionDurations = {
  /** Page / hero stage — readable, not sluggish */
  reveal: 0.42,
  item: 0.4,
  micro: 0.28,
} as const;

/**
 * Panel-stage reveal: fires as the section settles into the middle of the
 * viewport (pairs with document scroll-snap), not at the first pixel in.
 */
export const motionViewport = {
  once: true,
  amount: 0.45,
  margin: '0px 0px -12% 0px',
} as const;

export type FadeUpOptions = { delay?: number; y?: number; duration?: number };

/** Standard section / block entrance — soft rise as the panel settles. */
export function fadeUpReveal(options: FadeUpOptions = {}) {
  const { delay = 0, y = 16, duration = motionDurations.reveal } = options;
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: motionViewport,
    transition: {
      duration,
      delay,
      ease: MOTION_EASE,
    },
  };
}

/** Grid / list stagger */
export function fadeUpStagger(index: number, baseDelay = 0, stagger = 0.06) {
  return fadeUpReveal({ delay: baseDelay + index * stagger, y: 10 });
}

export const collapseTransition = {
  duration: motionDurations.micro,
  ease: MOTION_EASE,
} as const;

/** Page hero / above-the-fold sequences (not scroll-triggered) */
export function enterTransition(delay = 0) {
  return {
    duration: motionDurations.reveal,
    delay,
    ease: MOTION_EASE,
  };
}

/** Staggered `variants` container (location pages, dense grids) */
export function motionStaggerContainer(opts?: {
  staggerChildren?: number;
  delayChildren?: number;
}) {
  const staggerChildren = opts?.staggerChildren ?? 0.06;
  const delayChildren = opts?.delayChildren ?? 0.04;
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren, delayChildren },
    },
  };
}

/** Child variant paired with `motionStaggerContainer` — calm, not theatrical. */
export function motionStaggerItem(opts?: { y?: number }) {
  const y = opts?.y ?? 10;
  return {
    hidden: { opacity: 0, y },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: motionDurations.item,
        ease: MOTION_EASE,
      },
    },
  };
}
