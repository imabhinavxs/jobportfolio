"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { fadeInUpTransition, useMotionSafe } from "@/lib/motion";
import { projects, type Project } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import { StaggerGrid, StaggerItemStatic } from "./StaggerGrid";

function CaseStudyField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-accent sm:text-xs">
        {label}
      </p>
      <div className="text-sm leading-relaxed text-on-surface-variant sm:text-base">
        {children}
      </div>
    </div>
  );
}

function ProjectImage({
  project,
  isFeatured,
}: {
  project: Project;
  isFeatured: boolean;
}) {
  const useContain = project.imageFit === "contain";

  return (
        <div
          className={
            isFeatured
              ? "relative w-full shrink-0 overflow-hidden bg-[#0c0c0c] aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[22rem] xl:h-[24rem]"
              : "relative aspect-video w-full shrink-0 overflow-hidden bg-surface-container"
          }
        >
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
        src={project.image}
        alt={project.imageAlt}
        fill
        className={
          useContain
            ? "object-contain object-left-top p-0 sm:object-top lg:p-1"
            : "object-cover object-center"
        }
            sizes={
              isFeatured
                ? "(max-width: 1024px) 100vw, 42vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
          />
          </motion.div>
      <div
        className={`pointer-events-none absolute inset-0 ${
          isFeatured
            ? "bg-gradient-to-t from-background/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-background/40"
            : "bg-gradient-to-t from-background/50 via-transparent to-transparent"
        }`}
      />
      {isFeatured && (
        <span className="absolute left-4 top-4 z-10 rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-background sm:left-5 sm:top-5 sm:text-xs">
          Flagship
        </span>
      )}
    </div>
  );
}

function ProjectCaseStudy({ project }: { project: Project }) {
  const isFeatured = project.featured;
  const { transition } = useMotionSafe();

  return (
    <StaggerItemStatic>
      <motion.article
        whileHover={{ y: -6 }}
        transition={fadeInUpTransition}
        className={`case-study group overflow-hidden rounded-2xl ${
          isFeatured ? "lg:col-span-2" : ""
        }`}
      >
      <div
        className={`grid grid-cols-1 ${
          isFeatured
            ? "lg:grid-cols-[minmax(0,42%)_minmax(0,1fr)] lg:items-start"
            : ""
        }`}
      >
        <ProjectImage project={project} isFeatured={!!isFeatured} />

        <div
          className={`flex flex-col gap-4 p-5 sm:gap-5 sm:p-7 lg:gap-5 lg:p-8 ${
            isFeatured ? "lg:min-h-0" : ""
          }`}
        >
          <div>
            <h3
              className={`font-display font-bold text-on-surface ${
                isFeatured ? "text-xl sm:text-2xl lg:text-3xl" : "text-xl sm:text-2xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-outline">{project.subtitle}</p>
          </div>

          <CaseStudyField label="Problem">{project.problem}</CaseStudyField>
          <CaseStudyField label="Solution">{project.solution}</CaseStudyField>
          <CaseStudyField label="My Role">{project.role}</CaseStudyField>

          <CaseStudyField label="Outcome">
            <ul className="space-y-1.5">
              {project.outcome.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span className="font-medium text-on-surface">{item}</span>
                </li>
              ))}
            </ul>
          </CaseStudyField>

          <div className="rounded-lg border border-accent/15 bg-accent/5 p-4 sm:p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-accent sm:text-xs">
              What I learned
            </p>
            <p className="mt-2 text-sm italic leading-relaxed text-on-surface-variant sm:text-base">
              &ldquo;{project.learned}&rdquo;
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.links.map((link) => (
              <motion.a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, x: 2 }}
                whileTap={{ scale: 0.97 }}
                transition={transition}
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 px-4 py-2 text-xs font-semibold text-accent transition-colors hover:border-accent/50 hover:bg-accent/10 sm:text-sm"
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
      </motion.article>
    </StaggerItemStatic>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="px-5 py-20 sm:px-gutter sm:py-24 lg:py-28">
      <div className="mx-auto max-w-container">
        <SectionHeader
          label="Selected Projects"
          title="Case studies from the field"
          description="Each project follows the same arc: identify a real problem, ship fast, talk to users, and learn what actually works."
        />

        <StaggerGrid
          className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10"
          stagger={0.12}
        >
          {projects.map((project) => (
            <ProjectCaseStudy key={project.id} project={project} />
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
