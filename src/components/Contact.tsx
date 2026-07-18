"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, Linkedin, ArrowUpRight, Globe } from "lucide-react";
import {
  fadeInUpTransition,
  fadeInUpView,
  tapScale,
  useMotionSafe,
  viewportOnce,
} from "@/lib/motion";
import { contact } from "@/lib/data";

export default function Contact() {
  const { viewInitial, transition } = useMotionSafe();

  return (
    <section
      id="contact"
      className="relative px-5 py-20 sm:px-gutter sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[140px]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-container">
        <motion.div
          initial={viewInitial}
          whileInView="visible"
          viewport={viewportOnce}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.p
            variants={fadeInUpView}
            transition={transition}
            className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent"
          >
            Contact
          </motion.p>
          <motion.h2
            variants={fadeInUpView}
            transition={transition}
            className="font-display text-3xl font-bold text-on-surface sm:text-4xl lg:text-5xl"
          >
            Let&apos;s work together
          </motion.h2>
          <motion.p
            variants={fadeInUpView}
            transition={transition}
            className="mt-5 text-base leading-relaxed text-on-surface-variant sm:text-lg"
          >
            Looking for a Founder&apos;s Office or Operations hire who can own
            0→1 initiatives end to end? I&apos;d love to connect.
          </motion.p>

          <motion.div
            variants={fadeInUpView}
            transition={transition}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
          >
            <motion.a
              href={`mailto:${contact.email}`}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={tapScale}
              transition={fadeInUpTransition}
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-accent px-8 py-4 text-sm font-bold text-background accent-glow accent-glow-hover sm:text-base"
            >
              <Mail className="h-5 w-5" />
              Email Me
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </motion.a>
            <motion.a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={tapScale}
              transition={fadeInUpTransition}
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-outline-variant px-8 py-4 text-sm font-bold text-on-surface hover:border-accent/30 hover:bg-white/5 sm:text-base"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </motion.a>
            <motion.a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={tapScale}
              transition={fadeInUpTransition}
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-outline-variant px-8 py-4 text-sm font-bold text-on-surface hover:border-accent/30 hover:bg-white/5 sm:text-base"
            >
              <Linkedin className="h-5 w-5" />
              LinkedIn
            </motion.a>
            <motion.a
              href={contact.website}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={tapScale}
              transition={fadeInUpTransition}
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-outline-variant px-8 py-4 text-sm font-bold text-on-surface hover:border-accent/30 hover:bg-white/5 sm:text-base"
            >
              <Globe className="h-5 w-5" />
              Portfolio
            </motion.a>
          </motion.div>

          <motion.p
            variants={fadeInUpView}
            transition={transition}
            className="mt-8 text-sm text-outline"
          >
            {contact.phone} · {contact.email} · {contact.location}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
