"use client";

import { motion } from "framer-motion";
import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { fadeInUpTransition, viewportOnce } from "@/lib/motion";
import { contact } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative px-5 py-20 sm:px-gutter sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={fadeInUpTransition}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h2 className="font-display text-3xl font-bold text-on-surface sm:text-4xl lg:text-5xl">
            Let&apos;s build something together
          </h2>
          <p className="mt-5 text-base leading-relaxed text-on-surface-variant sm:text-lg">
            Looking for a Founder&apos;s Office, Generalist, or Product Ops role
            at your organization? I&apos;d love to hear what you&apos;re
            building.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center justify-center gap-3 rounded-lg bg-accent px-8 py-4 text-sm font-bold text-background transition-all hover:scale-[1.02] active:scale-95 accent-glow accent-glow-hover sm:text-base"
            >
              <Mail className="h-5 w-5" />
              Email Me
              <ArrowUpRight className="h-4 w-4 opacity-70" />
            </a>
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-outline-variant px-8 py-4 text-sm font-bold text-on-surface transition-all hover:border-accent/30 hover:bg-white/5 active:scale-95 sm:text-base"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </a>
          </div>

          <p className="mt-8 text-sm text-outline">
            {contact.email} · Gurugram, India
          </p>
        </motion.div>
      </div>
    </section>
  );
}
