export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export const fadeInUpTransition = {
  duration: 0.6,
  ease: [0.22, 1, 0.36, 1] as const,
};

export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

export const viewportOnce = {
  once: true,
  margin: "-50px" as const,
  amount: 0.1 as const,
};
