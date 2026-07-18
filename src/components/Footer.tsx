"use client";

import { contact } from "@/lib/data";
import FadeIn from "./FadeIn";

export default function Footer() {
  return (
    <FadeIn as="section" direction="up">
      <footer className="border-t border-white/5 bg-surface-container-lowest py-12 sm:py-16">
        <div className="mx-auto flex max-w-container flex-col items-center justify-center gap-3 px-5 sm:px-gutter">
          <div className="font-display text-sm font-bold text-on-surface">
            {contact.name}
          </div>
          <p className="text-center text-sm text-on-surface-variant">
            Founder&apos;s Office · Operations · 0→1 Builder
          </p>
          <a
            href={`mailto:${contact.email}`}
            className="text-xs text-outline transition-colors hover:text-accent"
          >
            {contact.email}
          </a>
          <p className="text-center text-xs text-outline">
            © {new Date().getFullYear()} {contact.name}
          </p>
        </div>
      </footer>
    </FadeIn>
  );
}
