import { useReducedMotion } from "framer-motion";

export const easeOut = [0.22, 1, 0.36, 1] as const;

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export const fadeInUpView = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const fadeInLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0 },
};

export const fadeInRight = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1 },
};

export const fadeInUpTransition = {
  duration: 0.6,
  ease: easeOut,
};

export const fastTransition = {
  duration: 0.35,
  ease: easeOut,
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export const staggerInView = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const viewportOnce = {
  once: true,
  margin: "-60px" as const,
  amount: 0.15 as const,
};

export const hoverLift = {
  y: -4,
  transition: fastTransition,
};

export const tapScale = {
  scale: 0.97,
};

export function useMotionSafe() {
  const reduced = useReducedMotion();
  return {
    reduced: !!reduced,
    viewInitial: reduced ? ("visible" as const) : ("hidden" as const),
    animateInitial: reduced ? false : ("initial" as const),
    transition: reduced ? { duration: 0 } : fadeInUpTransition,
  };
}
