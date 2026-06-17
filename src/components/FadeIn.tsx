"use client";

import { motion, type Variants } from "framer-motion";
import {
  fadeInUpTransition,
  fadeInUpView,
  fadeInLeft,
  fadeInRight,
  scaleIn,
  useMotionSafe,
  viewportOnce,
} from "@/lib/motion";

type Direction = "up" | "left" | "right" | "scale";

const variantMap: Record<Direction, Variants> = {
  up: fadeInUpView,
  left: fadeInLeft,
  right: fadeInRight,
  scale: scaleIn,
};

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  as?: "div" | "article" | "section";
}

export default function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
  as = "div",
}: FadeInProps) {
  const { viewInitial, transition } = useMotionSafe();
  const Component = motion[as];

  return (
    <Component
      initial={viewInitial}
      whileInView="visible"
      viewport={viewportOnce}
      variants={variantMap[direction]}
      transition={{ ...transition, delay }}
      className={className}
    >
      {children}
    </Component>
  );
}
