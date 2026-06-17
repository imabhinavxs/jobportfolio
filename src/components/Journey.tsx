"use client";

import { motion } from "framer-motion";
import { fadeInUpTransition, fadeInLeft, useMotionSafe, viewportOnce } from "@/lib/motion";
import { journey } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Journey() {
  const { viewInitial, transition } = useMotionSafe();

  return (
    <section
      id="journey"
      className="px-5 py-20 sm:px-gutter sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader
          label="My Journey"
          title="A year of building"
          description="Hands-on experience taking products from zero to real users — across QA, building, launching, and iterating."
        />

        <div className="relative">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={viewportOnce}
            transition={{ ...fadeInUpTransition, duration: 1 }}
            className="absolute left-[7px] top-2 hidden h-[calc(100%-16px)] w-px origin-top bg-gradient-to-b from-accent/40 via-accent/20 to-transparent sm:left-4 sm:block"
            aria-hidden
          />

          <motion.div
            initial={viewInitial}
            whileInView="visible"
            viewport={viewportOnce}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.1 } },
            }}
            className="space-y-8 sm:space-y-10"
          >
            {journey.map((milestone) => (
              <motion.article
                key={milestone.title}
                variants={fadeInLeft}
                transition={transition}
                whileHover={{ x: 4 }}
                className="relative sm:pl-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={viewportOnce}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="absolute left-0 top-1.5 hidden h-3 w-3 rounded-full border-2 border-accent bg-background sm:block"
                  aria-hidden
                />

                <div className="glass rounded-xl p-6 transition-colors duration-300 hover:border-accent/20 sm:p-8">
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
