"use client";

import {
  Bug,
  ClipboardList,
  Zap,
  Bot,
  Shield,
  Search,
  type LucideIcon,
} from "lucide-react";
import { strengths } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import { StaggerGrid, StaggerItem } from "./StaggerGrid";

const iconMap: Record<string, LucideIcon> = {
  bug: Bug,
  clipboard: ClipboardList,
  zap: Zap,
  bot: Bot,
  shield: Shield,
  search: Search,
};

export default function WhyHireMe() {
  return (
    <section
      id="why-me"
      className="bg-surface-container-lowest/40 px-5 py-20 sm:px-gutter sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader
          label="Why Hire Me"
          title="What I bring to your QA team"
          description="Not just a tester who follows scripts — someone who thinks like a user, hunts edge cases, and cares about what ships to production."
        />

        <StaggerGrid
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          stagger={0.07}
        >
          {strengths.map((strength) => {
            const Icon = iconMap[strength.icon];
            return (
              <StaggerItem key={strength.title}>
                <div className="glass glass-hover h-full rounded-xl p-6 sm:p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-on-surface sm:text-lg">
                    {strength.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {strength.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
