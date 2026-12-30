"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import Link from "next/link";
import { projects, type Project } from "@/lib/projects";
import { caseStudyPath, hasCaseStudy } from "@/lib/caseStudies";

/*
  /projects — side projects, one row each: screenshot in a glass frame,
  tagline, what it's built and shipped with, and links.
*/

const EASE = [0.2, 0.7, 0.2, 1] as const;

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  const headingId = `project-${project.slug}`;
  const isLive = project.status === "Live";

  return (
    <motion.article
      id={project.slug}
      aria-labelledby={headingId}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: EASE }}
      className="grid grid-cols-12 gap-x-0 md:gap-x-10 gap-y-10 items-start py-14 sm:py-20 border-t border-[color:var(--rule)] scroll-mt-16"
    >
      {/* Screenshot */}
      <figure className={`col-span-12 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 sm:-inset-10 -z-10 opacity-70 blur-2xl"
            style={{
              background: flip
                ? "radial-gradient(55% 50% at 75% 25%, rgba(217,170,112,0.18), transparent 70%), radial-gradient(45% 45% at 20% 85%, rgba(116,146,186,0.18), transparent 70%)"
                : "radial-gradient(55% 50% at 25% 25%, rgba(116,146,186,0.24), transparent 70%), radial-gradient(45% 45% at 80% 85%, rgba(217,170,112,0.14), transparent 70%)",
            }}
          />
          <div className="glass group rounded-[24px] p-2 sm:p-2.5">
            <div className="flex items-center gap-2 px-3 h-8" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.10]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.07]" />
              <span className="ml-3 truncate text-[0.8125rem] text-[color:var(--muted-2)]">
                {project.live ? project.live.replace(/^https?:\/\//, "") : project.slug}
              </span>
            </div>
            <div className="relative overflow-hidden rounded-[18px]">
              <Image
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                width={project.screenshot.width}
                height={project.screenshot.height}
                sizes="(min-width: 1024px) 680px, 100vw"
                className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.012]"
              />
            </div>
          </div>
        </div>
        <figcaption className="mt-4 flex items-center justify-between gap-3 text-[0.9375rem] text-[color:var(--muted)]">
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: isLive ? "var(--online)" : "var(--accent)" }}
            />
            {project.status}
          </span>
          <span>{project.platforms}</span>
        </figcaption>
      </figure>

      {/* Copy */}
      <div className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <h2 id={headingId} className="type-display text-[3rem] sm:text-[4rem]">
          {project.name}
        </h2>
        <p className="mt-5 text-[1.25rem] sm:text-[1.4rem] leading-snug text-pretty">{project.tagline}</p>
        <p className="mt-4 leading-relaxed text-[color:var(--muted)] text-pretty">{project.summary}</p>

        <h3 className="mt-9 mb-2 text-[color:var(--muted)]">Built and shipped with</h3>
        <dl className="border-t border-[color:var(--rule)]">
          {project.toolGroups.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-[5.5rem_1fr] gap-3 py-3 border-b border-[color:var(--rule)]"
            >
              <dt className="text-[0.9375rem] text-[color:var(--muted)]">{group.label}</dt>
              <dd className="flex flex-wrap gap-x-1.5 gap-y-0.5 text-[0.9875rem]">
                {group.tools.map((tool, j) => (
                  <span key={tool}>
                    {tool}
                    {j < group.tools.length - 1 && (
                      <span className="text-[color:var(--muted-2)]" aria-hidden="true">,</span>
                    )}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="group btn btn-primary">
              Open {project.name}
              <ArrowUpRight className="h-4 w-4 inline-shift" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {hasCaseStudy(project.slug) && (
            <Link href={caseStudyPath(project.slug)} className="group btn btn-ghost">
              Read the case study
              <span className="sr-only">for {project.name}</span>
              <ArrowRight className="h-4 w-4 inline-shift" aria-hidden="true" />
            </Link>
          )}
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <Github className="h-4 w-4" aria-hidden="true" />
            Source
            <span className="sr-only">for {project.name} on GitHub (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      aria-labelledby="projects-heading"
      className="relative min-h-screen px-5 sm:px-6 md:px-10 pt-32 sm:pt-36 md:pt-44 pb-16 sm:pb-24 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-5 mb-12 sm:mb-16 items-end"
        >
          <h1
            id="projects-heading"
            className="col-span-12 md:col-span-7 type-display text-[3rem] sm:text-[4.5rem] md:text-[5.5rem]"
          >
            Side projects
          </h1>
          <p className="col-span-12 md:col-span-5 text-[1.0625rem] leading-relaxed text-[color:var(--muted)] max-w-md md:ml-auto text-pretty">
            Things I&apos;m building in my own time, from first commit to deploy.
          </p>
        </motion.div>

        {projects.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
