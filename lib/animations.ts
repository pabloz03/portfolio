import type { Transition, Variants } from "framer-motion";

export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN = [0.7, 0, 0.84, 0] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/* ~1.6 Hz, ratio 0.7: arrivals settle with a small overshoot */
export const SPRING: Transition = { type: "spring", stiffness: 110, damping: 15, mass: 1 };
/* Pointer-following values */
export const FOLLOW = { stiffness: 160, damping: 22, mass: 0.6 };

export const STAGGER = 0.06;

/* `custom` is the delay in seconds */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (delay = 0) => ({ opacity: 1, transition: { duration: 0.35, ease: EASE_OUT, delay } }),
};

export const slideInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { y: { ...SPRING, delay }, opacity: { duration: 0.3, ease: EASE_OUT, delay } },
  }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { scale: { ...SPRING, delay }, opacity: { duration: 0.3, ease: EASE_OUT, delay } },
  }),
};
