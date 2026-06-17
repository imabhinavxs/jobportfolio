"use client";

import { motion } from "framer-motion";
import { fadeInUpView, fadeInUpTransition, useMotionSafe, viewportOnce } from "@/lib/motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export default function SectionHeader({
  label,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const { viewInitial, transition } = useMotionSafe();

  return (
    <motion.div
      initial={viewInitial}
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.1 } },
      }}
      className={`mb-12 lg:mb-16 ${align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl"}`}
    >
      <motion.div variants={fadeInUpView} transition={transition}>
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
          {label}
        </p>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={viewportOnce}
          transition={{ ...fadeInUpTransition, delay: 0.15, duration: 0.5 }}
          className={`mb-4 h-px origin-left bg-gradient-to-r from-accent/50 to-transparent ${
            align === "center" ? "mx-auto w-16 origin-center" : "w-12"
          }`}
        />
      </motion.div>
      <motion.h2
        variants={fadeInUpView}
        transition={transition}
        className="font-display text-2xl font-bold leading-tight text-on-surface sm:text-3xl lg:text-4xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeInUpView}
          transition={transition}
          className="mt-4 text-base leading-relaxed text-on-surface-variant sm:text-lg"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
