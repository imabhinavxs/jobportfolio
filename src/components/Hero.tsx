"use client";

import { motion } from "framer-motion";
import {
  fadeInUp,
  fadeInUpTransition,
  staggerContainer,
  tapScale,
  useMotionSafe,
} from "@/lib/motion";
import { summary } from "@/lib/data";

export default function Hero() {
  const { animateInitial, transition } = useMotionSafe();

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-5 pt-20 sm:px-gutter">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-accent/5 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-accent-cyan/5 blur-[120px]"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-container">
        <motion.div
          variants={staggerContainer}
          initial={animateInitial}
          animate="animate"
          className="mx-auto max-w-3xl space-y-7 text-center sm:space-y-8"
        >
          <motion.p
            variants={fadeInUp}
            transition={transition}
            className="text-sm font-medium uppercase tracking-[0.2em] text-accent"
          >
            Abhinav Shukla
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            transition={transition}
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-on-background sm:text-5xl md:text-6xl lg:text-7xl"
          >
            QA Engineer.{" "}
            <span className="text-accent">Bug Hunter.</span>{" "}
            Quality Advocate.
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            transition={transition}
            className="mx-auto max-w-2xl text-base leading-relaxed text-on-surface-variant sm:text-lg md:text-xl"
          >
            {summary}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            transition={transition}
            className="flex flex-col items-center justify-center gap-3 pt-1 sm:flex-row sm:gap-4"
          >
            <motion.button
              type="button"
              onClick={() => scrollTo("#experience")}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={tapScale}
              transition={fadeInUpTransition}
              className="rounded-lg bg-accent px-7 py-3.5 text-sm font-bold text-background accent-glow accent-glow-hover sm:px-8 sm:py-4 sm:text-base"
            >
              View Experience
            </motion.button>
            <motion.button
              type="button"
              onClick={() => scrollTo("#contact")}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={tapScale}
              transition={fadeInUpTransition}
              className="rounded-lg border border-accent/40 px-7 py-3.5 text-sm font-bold text-accent hover:bg-accent/10 sm:px-8 sm:py-4 sm:text-base"
            >
              Get in Touch
            </motion.button>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            transition={transition}
            className="text-sm text-on-surface-variant"
          >
            Gurugram, India · Open to relocate
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
