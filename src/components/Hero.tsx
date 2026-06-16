"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeInUp, fadeInUpTransition, staggerContainer } from "@/lib/motion";

const heroMockupImage =
  "https://firebasestorage.googleapis.com/v0/b/dingding-40c71.firebasestorage.app/o/WhatsApp%20Image%202026-06-14%20at%2021.40.12.jpeg?alt=media&token=a6b43aab-c7cc-407d-b784-85907456f9b8";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex min-h-screen flex-col justify-center px-5 pt-20 sm:px-gutter">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-accent/5 blur-[120px]" />
        <div className="absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-accent-cyan/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[55%_1fr] lg:gap-16 xl:gap-20">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-7 sm:space-y-8"
          >
            <motion.div
              variants={fadeInUp}
              transition={fadeInUpTransition}
              className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-medium uppercase tracking-[0.15em] text-accent">
                Open to Founder&apos;s Office roles
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              transition={{ ...fadeInUpTransition, delay: 0.1 }}
              className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-on-background sm:text-5xl md:text-6xl lg:text-[4.25rem]"
            >
              Product Builder.{" "}
              <span className="text-accent">Startup Operator.</span>{" "}
              Problem Solver.
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              transition={{ ...fadeInUpTransition, delay: 0.2 }}
              className="max-w-xl text-base leading-relaxed text-on-surface-variant sm:text-lg md:text-xl"
            >
              I turn ideas into live products and real user feedback. I build,
              test, acquire users, and iterate — using AI tools to move at
              startup speed.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              transition={{ ...fadeInUpTransition, delay: 0.3 }}
              className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:gap-4"
            >
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="rounded-lg bg-accent px-7 py-3.5 text-sm font-bold text-background transition-all hover:scale-[1.02] active:scale-95 accent-glow accent-glow-hover sm:px-8 sm:py-4 sm:text-base"
              >
                View Projects
              </button>
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="rounded-lg border border-accent/40 px-7 py-3.5 text-sm font-bold text-accent transition-all hover:bg-accent/10 active:scale-95 sm:px-8 sm:py-4 sm:text-base"
              >
                Let&apos;s Talk
              </button>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              transition={{ ...fadeInUpTransition, delay: 0.4 }}
              className="text-sm text-on-surface-variant"
            >
              Based in Gurugram · Open to relocate anywhere
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...fadeInUpTransition, delay: 0.5 }}
            className="hidden justify-center lg:flex"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="-rotate-3"
            >
              <div className="relative rounded-[2.5rem] border border-white/10 bg-surface-container p-2 shadow-[0_0_80px_rgba(57,255,136,0.12)]">
                <div className="relative aspect-[9/19] w-[260px] overflow-hidden rounded-[2rem] border border-accent/15 xl:w-[300px]">
                  <Image
                    src={heroMockupImage}
                    alt="DingDing app — live product with real users"
                    fill
                    className="object-cover object-top"
                    sizes="300px"
                    priority
                  />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-accent/20 bg-background/90 px-4 py-1.5 text-xs font-medium text-accent backdrop-blur-sm">
                  Live product · 1.5L+ orders
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
