"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { fadeInUpTransition, useMotionSafe } from "@/lib/motion";
import { experience } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import { StaggerGrid, StaggerItemStatic } from "./StaggerGrid";

export default function Experience() {
  const { transition } = useMotionSafe();

  return (
    <section
      id="experience"
      className="px-5 py-20 sm:px-gutter sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader
          label="Experience"
          title="Where I've tested"
          description="Hands-on QA across live production apps and ad tech platforms — manual testing, automation, and release sign-off."
        />

        <StaggerGrid className="space-y-6" stagger={0.12}>
          {experience.map((job) => (
            <StaggerItemStatic key={job.id}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={fadeInUpTransition}
                className={`glass rounded-2xl p-6 sm:p-8 ${
                  job.featured ? "border-accent/20" : ""
                }`}
              >
                <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                      <Briefcase className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-xl font-bold text-on-surface sm:text-2xl">
                          {job.title}
                        </h3>
                        {job.featured && (
                          <span className="rounded-full bg-accent px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-background sm:text-xs">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-accent sm:text-base">
                        {job.company}
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-sm text-on-surface-variant">
                    <p>{job.period}</p>
                    <p className="mt-0.5">{job.location}</p>
                  </div>
                </div>

                <ul className="space-y-3 border-t border-white/10 pt-5">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-on-surface-variant sm:text-base"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            </StaggerItemStatic>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
