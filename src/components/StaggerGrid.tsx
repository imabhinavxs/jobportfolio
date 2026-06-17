"use client";

import { motion } from "framer-motion";
import {
  fadeInUpView,
  staggerInView,
  useMotionSafe,
  viewportOnce,
  fadeInUpTransition,
} from "@/lib/motion";

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}

export function StaggerGrid({
  children,
  className,
  stagger = 0.08,
}: StaggerGridProps) {
  const { viewInitial, transition } = useMotionSafe();

  return (
    <motion.div
      initial={viewInitial}
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        ...staggerInView,
        visible: {
          transition: { staggerChildren: stagger, delayChildren: 0.05 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const { transition } = useMotionSafe();

  return (
    <motion.div
      variants={fadeInUpView}
      transition={transition}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItemStatic({
  children,
  className,
  delay = 0,
}: StaggerItemProps & { delay?: number }) {
  const { transition } = useMotionSafe();

  return (
    <motion.div
      variants={fadeInUpView}
      transition={{ ...transition, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
