"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, contact } from "@/lib/data";

const HEADER_OFFSET = 72;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const headerBg = useTransform(
    scrollY,
    [0, 80],
    ["rgba(10, 10, 10, 0.85)", "rgba(10, 10, 10, 0.97)"]
  );
  const headerShadow = useTransform(
    scrollY,
    [0, 80],
    ["0px 0px 0px rgba(0,0,0,0)", "0px 8px 32px rgba(0,0,0,0.4)"]
  );

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);

    // Wait for drawer close so scroll isn't blocked on mobile
    window.setTimeout(() => {
      const el = document.querySelector(href);
      if (!el) return;

      const top =
        el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top, behavior: "smooth" });
    }, 150);
  };

  return (
    <motion.header
      style={{ backgroundColor: headerBg, boxShadow: headerShadow }}
      className="fixed top-0 z-50 w-full border-b border-white/5 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-5 sm:px-gutter">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-display text-lg font-bold tracking-tight text-on-surface sm:text-xl"
        >
          Abhinav Shukla
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              whileHover={{ y: -1 }}
              transition={{ duration: 0.2 }}
              className="text-sm font-medium text-on-surface-variant transition-colors hover:text-accent"
            >
              {link.label}
            </motion.a>
          ))}
          <motion.a
            href={`mailto:${contact.email}`}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-bold text-background accent-glow"
          >
            Hire Me
          </motion.a>
        </nav>

        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="relative z-[60] text-on-surface-variant transition-colors hover:text-accent lg:hidden"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 top-16 z-40 bg-black/50 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-50 border-t border-white/5 bg-background lg:hidden"
            >
              <div className="flex flex-col gap-1 px-5 py-4">
                {navLinks.map((link) => (
                  <button
                    key={link.href}
                    type="button"
                    onClick={() => handleNavClick(link.href)}
                    className="w-full rounded-lg px-3 py-3 text-left text-base font-medium text-on-surface-variant transition-colors hover:bg-white/5 hover:text-accent active:bg-white/10"
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href={`mailto:${contact.email}`}
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 block rounded-lg bg-accent px-3 py-3 text-center text-base font-bold text-background active:opacity-90"
                >
                  Hire Me
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
