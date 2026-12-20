"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { Corners, RegMark, StatusDot } from "./hud";

/*
  /projects — side projects, one row each: screenshot, tagline, tools.
  Styling only uses the site's tokens (var(--*)) and shared classes
  (type-display, meta, hud-panel …), so a theme change restyles it.
*/

const EASE = [0.2, 0.7, 0.2, 1] as const;

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const flip = index % 2 === 1;
  const headingId = `project-${project.slug}`;
  const isLive = project.status === "Live";

  return (
    <motion.article
      aria-labelledby={headingId}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: EASE }}
      className="grid grid-cols-12 gap-x-8 gap-y-8 items-start py-12 sm:py-16"
      style={{ borderTop: index === 0 ? undefined : "1px solid var(--rule)" }}
    >
      {/* ── Screenshot ── */}
      <figure
        className={`col-span-12 lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <div className="hud-panel armable group relative p-2 sm:p-3">
          <Corners />
          <div
            className="flex items-center gap-2 px-2 pb-2 sm:pb-3"
            aria-hidden="true"
          >
            <span className="w-2 h-2 rounded-full" style={{ background: "var(--rule)" }} />
            <span className="w-2 h-2 rounded-full" style={{ background: "var(--rule)" }} />
            <span className="w-2 h-2 rounded-full" style={{ background: "var(--rule)" }} />
            <span className="meta ml-2 truncate">
              {project.live ? project.live.replace(/^https?:\/\//, "") : `${project.slug} · local build`}
            </span>
          </div>
          <div className="relative overflow-hidden" style={{ border: "1px solid var(--rule)" }}>
            <Image
              src={project.screenshot.src}
              alt={project.screenshot.alt}
              width={project.screenshot.width}
              height={project.screenshot.height}
              sizes="(min-width: 1024px) 640px, 100vw"
              className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.015]"
            />
          </div>
        </div>
        <figcaption className="meta mt-3 flex items-center justify-between gap-3">
          <span>FIG. {num}</span>
          <span>{project.platforms}</span>
        </figcaption>
      </figure>

      {/* ── Copy ── */}
      <div className={`col-span-12 lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div className="flex items-center justify-between gap-4 mb-5">
          <span className="index-num">PROJECT {num}</span>
          <span
            className="meta inline-flex items-center gap-2 px-2 py-1"
            style={{
              border: "1px solid",
              borderColor: isLive
                ? "color-mix(in oklab, var(--online) 55%, var(--rule))"
                : "color-mix(in oklab, var(--accent) 45%, var(--rule))",
              color: isLive ? "var(--online)" : "var(--accent)",
            }}
          >
            {isLive && <StatusDot />}
            {project.status}
          </span>
        </div>

        <h2
          id={headingId}
          className="type-display text-5xl sm:text-6xl text-[color:var(--foreground)] mb-5"
        >
          {project.name}
        </h2>

        <p className="text-xl sm:text-[1.4rem] leading-snug text-[color:var(--foreground)] mb-4 text-pretty">
          {project.tagline}
        </p>
        <p className="text-[0.95rem] leading-relaxed text-[color:var(--muted)] mb-8 text-pretty">
          {project.summary}
        </p>

        <h3 className="meta mb-3">Built &amp; shipped with</h3>
        <dl className="mb-8" style={{ borderTop: "1px solid var(--rule)" }}>
          {project.toolGroups.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-[5.5rem_1fr] gap-3 py-2.5"
              style={{ borderBottom: "1px solid var(--rule)" }}
            >
              <dt className="meta pt-1">{group.label}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className="mono text-[0.75rem] px-2 py-0.5 text-[color:var(--foreground)]"
                    style={{
                      background: "var(--surface-alt)",
                      border: "1px solid var(--rule)",
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 min-h-[44px] mono text-[0.78rem] uppercase tracking-[0.1em] transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)", color: "var(--accent-ink)" }}
            >
              Open {project.name}
              <ArrowUpRight className="w-4 h-4 inline-shift" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-4 min-h-[44px] mono text-[0.78rem] uppercase tracking-[0.1em] text-[color:var(--foreground)] transition-colors hover:text-[color:var(--accent)]"
            style={{ border: "1px solid var(--border)" }}
          >
            <Github className="w-4 h-4" aria-hidden="true" />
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
      className="relative min-h-screen px-5 sm:px-6 md:px-10 pt-24 sm:pt-28 md:pt-32 pb-20 sm:pb-24"
    >
      <div className="max-w-6xl mx-auto">
        {/* ── Module strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex items-center justify-between gap-4 pb-3 mb-8 sm:mb-10"
          style={{ borderBottom: "1px solid var(--rule)" }}
        >
          <span className="flex items-center gap-3">
            <RegMark />
            <span className="index-num">MODULE 04</span>
          </span>
          <span className="flex items-center gap-3">
            <span className="meta">After Hours</span>
            <RegMark />
          </span>
        </motion.div>

        {/* ── Page head ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: EASE }}
          className="grid grid-cols-12 gap-x-8 gap-y-5 mb-4 items-end"
        >
          <div className="col-span-12 md:col-span-8">
            <h1
              id="projects-heading"
              className="type-display text-[2.5rem] min-[420px]:text-[3.25rem] sm:text-6xl md:text-7xl text-[color:var(--foreground)]"
            >
              Side Projects
            </h1>
          </div>
          <div className="col-span-12 md:col-span-4">
            <p className="text-[0.95rem] leading-relaxed text-[color:var(--muted)] md:text-right max-w-sm md:ml-auto text-pretty">
              Two apps I&apos;m building in my own time, from first commit to
              deploy.
            </p>
          </div>
        </motion.div>

        {projects.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
