"use client";

import { motion } from "framer-motion";
import { fadeInUpTransition, viewportOnce } from "@/lib/motion";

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
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={fadeInUpTransition}
      className={`mb-12 lg:mb-16 ${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-3xl"}`}
    >
      <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
        {label}
      </p>
      <h2 className="font-display text-2xl font-bold leading-tight text-on-surface sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-on-surface-variant sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
