"use client";

import { motion } from "framer-motion";
import { fadeInUpTransition, viewportOnce } from "@/lib/motion";
import { journey } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Journey() {
  return (
    <section
      id="journey"
      className="px-5 py-20 sm:px-gutter sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader
          label="My Journey"
          title="A year of building"
          description="This wasn't time off — it was operator training. I went from QA to launching live products, acquiring users, and running daily operations."
        />

        <div className="relative">
          <div
            className="absolute left-[7px] top-2 hidden h-[calc(100%-16px)] w-px bg-gradient-to-b from-accent/40 via-accent/20 to-transparent sm:left-4 sm:block"
            aria-hidden
          />

          <div className="space-y-8 sm:space-y-10">
            {journey.map((milestone, index) => (
              <motion.article
                key={milestone.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{ ...fadeInUpTransition, delay: index * 0.08 }}
                className="relative sm:pl-12"
              >
                <div
                  className="absolute left-0 top-1.5 hidden h-3 w-3 rounded-full border-2 border-accent bg-background sm:block"
                  aria-hidden
                />

                <div className="glass rounded-xl p-6 sm:p-8">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-accent">
                      {milestone.period}
                    </span>
                    {milestone.highlight && (
                      <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent sm:text-xs">
                        {milestone.highlight}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-on-surface sm:text-xl">
                    {milestone.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-on-surface-variant sm:text-base">
                    {milestone.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
