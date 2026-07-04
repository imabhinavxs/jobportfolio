"use client";

import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import { StaggerGrid, StaggerItem } from "./StaggerGrid";

export default function Education() {
  return (
    <section id="education" className="px-5 py-20 sm:px-gutter sm:py-24 lg:py-28">
      <div className="mx-auto max-w-container">
        <SectionHeader
          label="Education"
          title="Academic background"
          description="Computer Science foundation with a strong academic record."
        />

        <StaggerGrid
          className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6"
          stagger={0.1}
        >
          {education.map((item) => (
            <StaggerItem key={item.degree}>
              <div className="glass glass-hover h-full rounded-xl p-6 sm:p-7">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <GraduationCap className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-display text-base font-bold text-on-surface sm:text-lg">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm text-on-surface-variant">
                  {item.institution}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
                  <span className="text-outline">{item.period}</span>
                  <span className="font-semibold text-accent">{item.score}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
