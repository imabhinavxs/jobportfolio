"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Users,
  Zap,
  Sparkles,
  Shield,
  MessageCircle,
  Compass,
  type LucideIcon,
} from "lucide-react";
import { fadeInUpTransition, viewportOnce } from "@/lib/motion";
import { strengths } from "@/lib/data";
import SectionHeader from "./SectionHeader";

const iconMap: Record<string, LucideIcon> = {
  brain: Brain,
  users: Users,
  zap: Zap,
  sparkles: Sparkles,
  shield: Shield,
  message: MessageCircle,
  compass: Compass,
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
          title="What I bring to your organization"
          description="Not a developer looking for a coding job. An operator who builds, ships, talks to users, and figures out what works."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {strengths.map((strength, index) => {
            const Icon = iconMap[strength.icon];
            return (
              <motion.div
                key={strength.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ ...fadeInUpTransition, delay: index * 0.06 }}
                className="glass glass-hover rounded-xl p-6 sm:p-7"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-accent/10">
                  <Icon className="h-5 w-5 text-accent" />
                </div>
                <h3 className="font-display text-base font-semibold text-on-surface sm:text-lg">
                  {strength.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  {strength.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
