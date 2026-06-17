"use client";

import { motion } from "framer-motion";
import { impactMetrics } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import { StaggerGrid, StaggerItem } from "./StaggerGrid";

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

        <StaggerGrid
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5"
          stagger={0.07}
        >
          {impactMetrics.map((metric) => (
            <StaggerItem key={metric.label}>
              <div className="metric-card group h-full rounded-xl p-5 sm:p-6">
                <motion.p
                  className="font-display text-2xl font-bold text-accent sm:text-3xl lg:text-4xl"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  {metric.value}
                </motion.p>
                <p className="mt-2 text-sm font-semibold text-on-surface sm:text-base">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-on-surface-variant sm:text-sm">
                  {metric.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
