"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { projects, type Project } from "@/lib/projects";
import { caseStudyPath, hasCaseStudy } from "@/lib/caseStudies";

/*
  The home page's look at the side projects: a screenshot, a name and a
  line each. A card opens the project's case study when it has one, and
  its write-up on /projects when it doesn't. The copy and screenshots
  come from lib/projects, the same source as the Projects page.
*/

/* The first four in lib/projects are shown; reorder there to change them. */
const FEATURED = projects.slice(0, 4);

const EASE = [0.2, 0.7, 0.2, 1] as const;

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isLive = project.status === "Live";
  const caseStudy = hasCaseStudy(project.slug);
  const href = caseStudy ? caseStudyPath(project.slug) : `/projects#${project.slug}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: EASE }}
      className="group relative"
    >
      {/* Screenshot in the same glass window as on the Projects page */}
      <div className="glass rounded-[24px] p-2 sm:p-2.5 transition-colors duration-300 group-hover:border-[color:var(--border)]">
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
            sizes="(min-width: 768px) 560px, 100vw"
            className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.02]"
          />
        </div>
      </div>

      <div className="mt-6 flex items-start justify-between gap-6 px-1">
        <div>
          <h3 className="type-title text-[1.75rem] sm:text-[2rem]">
            {/* The link's ::after covers the whole card, so all of it is clickable
                while screen readers hear just the project's name. */}
            <Link href={href} className="after:absolute after:inset-0 after:rounded-[24px]">
              {project.name}
            </Link>
          </h3>
          <p className="mt-2 max-w-md text-[color:var(--muted)] text-pretty">{project.tagline}</p>
        </div>
        <span
          aria-hidden="true"
          className="inline-shift mt-1.5 text-[1.375rem] leading-none text-[color:var(--muted)] transition-colors group-hover:text-[color:var(--accent)]"
        >
          ↗
        </span>
      </div>

      <p className="mt-4 flex items-center gap-2 px-1 text-[0.9375rem] text-[color:var(--muted)]">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: isLive ? "var(--online)" : "var(--accent)" }}
        />
        <span>{project.status}</span>
        <span aria-hidden="true">·</span>
        <span>{project.platforms}</span>
        {caseStudy && (
          <>
            <span aria-hidden="true">·</span>
            <span className="text-[color:var(--foreground)]">Case study</span>
          </>
        )}
      </p>
    </motion.article>
  );
}

export default function FeaturedProjects() {
  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="relative py-16 sm:py-24 px-5 sm:px-6 md:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          heading="Side projects"
          headingId="featured-projects-heading"
          description="Things I'm building in my own time, from first commit to deploy."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-14 sm:gap-y-16">
          {FEATURED.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <div className="mt-14 sm:mt-16 pt-8 border-t border-[color:var(--rule)] flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
          <p className="max-w-lg text-[color:var(--muted)] text-pretty">
            Each one has a longer write-up, the full stack behind it, and links to the live app and
            the source.
          </p>
          <Link href="/projects" className="group btn btn-ghost">
            See my side projects
            <span className="inline-shift" aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
