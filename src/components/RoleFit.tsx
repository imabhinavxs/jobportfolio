"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { roleFit } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import { StaggerGrid, StaggerItem } from "./StaggerGrid";

export default function RoleFit() {
  return (
    <section id="fit" className="px-5 py-20 sm:px-gutter sm:py-24 lg:py-28">
      <div className="mx-auto max-w-container">
        <SectionHeader
          label="Where I Fit"
          title="High-impact roles I thrive in"
          description="Whether you're hiring for product, operations, or a founder's office — I bring the same thing: execution, user understanding, and real ownership."
          align="center"
        />

        <StaggerGrid
          className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8"
          stagger={0.1}
        >
          {roleFit.map((fit) => (
            <StaggerItem key={fit.role}>
              <article className="glass flex h-full flex-col rounded-xl p-7 sm:p-8">
                <h3 className="font-display text-xl font-bold text-on-surface">
                  {fit.role}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-on-surface-variant sm:text-base">
                  {fit.description}
                </p>
                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                  {fit.mappings.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="flex items-start gap-3 text-sm text-on-surface"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
