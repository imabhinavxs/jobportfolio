"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, contact } from "@/lib/data";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-5 sm:px-gutter">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-display text-lg font-bold tracking-tight text-on-surface sm:text-xl"
        >
          Abhinav
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="text-sm font-medium text-on-surface-variant transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`mailto:${contact.email}`}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-bold text-background transition-all hover:scale-[1.02] accent-glow"
          >
            Hire Me
          </a>
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="text-on-surface-variant transition-colors hover:text-accent lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/5 bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="rounded-lg px-3 py-3 text-base font-medium text-on-surface-variant transition-colors hover:bg-white/5 hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={`mailto:${contact.email}`}
                className="mt-2 rounded-lg bg-accent px-3 py-3 text-center text-base font-bold text-background"
              >
                Hire Me
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
