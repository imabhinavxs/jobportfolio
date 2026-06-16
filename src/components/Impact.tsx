"use client";

import { motion } from "framer-motion";
import { fadeInUpTransition, viewportOnce } from "@/lib/motion";
import { impactMetrics } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Impact() {
  return (
    <section
      id="impact"
      className="border-y border-white/5 bg-surface-container-lowest/60 px-5 py-20 sm:px-gutter sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader
          label="Impact"
          title="Outcomes, not outputs"
          description="I measure success by what shipped, who used it, and what changed — not by tools or tech stacks."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {impactMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ ...fadeInUpTransition, delay: index * 0.06 }}
              className="metric-card group rounded-xl p-5 sm:p-6"
            >
              <p className="font-display text-2xl font-bold text-accent sm:text-3xl lg:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-on-surface sm:text-base">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-on-surface-variant sm:text-sm">
                {metric.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
