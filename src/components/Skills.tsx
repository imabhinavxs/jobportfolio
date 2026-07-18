"use client";

import { skillCategories } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import { StaggerGrid, StaggerItem } from "./StaggerGrid";

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-y border-white/5 bg-surface-container-lowest/40 px-5 py-20 sm:px-gutter sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader
          label="Skills"
          title="How I get work done"
          description="Strategy, operations, execution, and analytics — with the tools to move fast."
        />

        <StaggerGrid
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 lg:gap-6"
          stagger={0.08}
        >
          {skillCategories.map((group) => (
            <StaggerItem key={group.category}>
              <div className="glass glass-hover h-full rounded-xl p-6">
                <h3 className="mb-4 font-display text-sm font-bold uppercase tracking-wider text-accent">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-surface-container-high px-2.5 py-1 text-xs font-medium text-on-surface sm:text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
