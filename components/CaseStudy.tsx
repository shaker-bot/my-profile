import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import type { CaseStudy as CaseStudyContent, Point } from "@/lib/caseStudies";
import type { Project } from "@/lib/projects";

/*
  /projects/<slug> — the long read on one project: what it is, what it
  had to do, the decisions behind it, what they cost, and how it's tested
  and shipped. The copy comes from lib/caseStudies.ts.

  No entrance animations here: the page fades in with every other page
  (app/template.tsx), and a long read is better left still.
*/

/** A titled band of the page: the heading in the left column, the content in the right. */
function Band({ id, heading, children }: { id: string; heading: string; children: ReactNode }) {
  return (
    <section
      aria-labelledby={id}
      className="grid grid-cols-12 gap-x-0 md:gap-x-10 gap-y-6 py-12 sm:py-16 border-t border-[color:var(--rule)]"
    >
      <h2 id={id} className="col-span-12 md:col-span-4 type-title text-[1.75rem] sm:text-[2rem] md:sticky md:top-28 md:self-start text-balance">
        {heading}
      </h2>
      <div className="col-span-12 md:col-span-8">{children}</div>
    </section>
  );
}

function Prose({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="space-y-4 max-w-[65ch] text-[1.0625rem] leading-relaxed text-[color:var(--muted)] text-pretty">
      {paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

/** Titled points in a ruled list: the title on the left, a line about it on the right. */
function PointList({ items }: { items: Point[] }) {
  return (
    <dl className="border-t border-[color:var(--rule)]">
      {items.map((item) => (
        <div
          key={item.title}
          className="grid grid-cols-1 sm:grid-cols-[13rem_1fr] gap-x-6 gap-y-1 py-4 border-b border-[color:var(--rule)]"
        >
          <dt className="font-medium">{item.title}</dt>
          <dd className="text-[color:var(--muted)] leading-relaxed text-pretty">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function CaseStudy({ study, project }: { study: CaseStudyContent; project: Project }) {
  const isLive = project.status === "Live";
  const fileUrl = (path: string) => `${project.repo}/blob/main/${path}`;

  return (
    <article
      aria-labelledby="case-study-heading"
      className="relative px-5 sm:px-6 md:px-10 pt-32 sm:pt-36 md:pt-44 pb-16 sm:pb-24 overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header>
          <p className="flex items-center gap-3 text-[0.9375rem] text-[color:var(--muted)]">
            <Link
              href={`/projects#${project.slug}`}
              className="group inline-flex items-center gap-2 rounded-full border border-[color:var(--border)] px-4 py-2 text-[color:var(--foreground)] transition-colors hover:bg-white/[0.05]"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              All projects
            </Link>
            <span aria-hidden="true">/</span>
            Case study
          </p>

          <div className="mt-8 grid grid-cols-12 gap-x-0 md:gap-x-8 gap-y-5 items-end">
            <h1
              id="case-study-heading"
              className="col-span-12 md:col-span-5 type-display text-[3.25rem] sm:text-[4.5rem] md:text-[5.5rem]"
            >
              {project.name}
            </h1>
            <p className="col-span-12 md:col-span-7 text-[1.25rem] sm:text-[1.4rem] leading-snug text-pretty md:pb-3">
              {study.lede}
            </p>
          </div>

          <dl className="mt-10 sm:mt-12 grid grid-cols-2 md:grid-cols-4 border-t border-[color:var(--rule)]">
            {study.facts.map((fact) => (
              <div key={fact.label} className="py-4 pr-4 border-b border-[color:var(--rule)]">
                <dt className="text-[0.9375rem] text-[color:var(--muted)]">{fact.label}</dt>
                <dd className="mt-1 flex items-center gap-2 text-[1.0625rem]">
                  {fact.label === "Status" && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: isLive ? "var(--online)" : "var(--accent)" }}
                    />
                  )}
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </header>

        {/* Screenshot, in the same glass window as the Projects page */}
        <figure className="relative mt-12 sm:mt-16 mb-12 sm:mb-16">
          <div
            aria-hidden="true"
            className="absolute -inset-6 sm:-inset-10 -z-10 opacity-70 blur-2xl"
            style={{
              background:
                "radial-gradient(45% 50% at 20% 20%, rgba(116,146,186,0.22), transparent 70%), radial-gradient(40% 45% at 85% 85%, rgba(217,170,112,0.14), transparent 70%)",
            }}
          />
          <div className="glass rounded-[24px] p-2 sm:p-2.5">
            <div className="flex items-center gap-2 px-3 h-8" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.10]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.07]" />
              <span className="ml-3 truncate text-[0.8125rem] text-[color:var(--muted-2)]">
                {project.live ? project.live.replace(/^https?:\/\//, "") : project.slug}
              </span>
            </div>
            <div className="overflow-hidden rounded-[18px]">
              <Image
                src={project.screenshot.src}
                alt={project.screenshot.alt}
                width={project.screenshot.width}
                height={project.screenshot.height}
                sizes="(min-width: 1152px) 1132px, 100vw"
                priority
                className="w-full h-auto"
              />
            </div>
          </div>
        </figure>

        <Band id="cs-overview" heading="What it is">
          <Prose paragraphs={study.overview} />
          <h3 className="mt-10 mb-3 text-[color:var(--muted)]">{study.parts.heading}</h3>
          <PointList items={study.parts.items} />
        </Band>

        <Band id="cs-goals" heading="What it had to do">
          <PointList items={study.goals} />
        </Band>

        <Band id="cs-decisions" heading="How it's built, and why">
          <ol className="space-y-12 sm:space-y-14">
            {study.decisions.map((decision, i) => (
              <li key={decision.title} className="grid grid-cols-[2.5rem_1fr] gap-x-2">
                <span aria-hidden="true" className="pt-1 text-[0.9375rem] tabular-nums text-[color:var(--accent)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-title text-[1.375rem] sm:text-[1.5rem] text-balance">{decision.title}</h3>
                  <div className="mt-3">
                    <Prose paragraphs={decision.body} />
                  </div>

                  {decision.steps && (
                    <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {decision.steps.map((step, j) => (
                        <li key={`${step.title}-${j}`} className="glass rounded-2xl p-4">
                          <p className="flex items-center gap-2.5 font-medium">
                            <span
                              aria-hidden="true"
                              className="flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--accent-soft)] text-[0.8125rem] tabular-nums text-[color:var(--accent)]"
                            >
                              {j + 1}
                            </span>
                            {step.title}
                          </p>
                          <p className="mt-2 text-[0.9375rem] leading-relaxed text-[color:var(--muted)] text-pretty">
                            {step.body}
                          </p>
                        </li>
                      ))}
                    </ol>
                  )}

                  {decision.files && (
                    <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-[0.9375rem] text-[color:var(--muted)]">
                      <span>In the code:</span>
                      {decision.files.map((file) => (
                        <a
                          key={file}
                          href={fileUrl(file)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full border border-[color:var(--rule)] px-3 py-1 text-[0.875rem] text-[color:var(--foreground)] transition-colors hover:border-[color:var(--border)] hover:bg-white/[0.05]"
                        >
                          {file}
                          <span className="sr-only"> on GitHub (opens in a new tab)</span>
                        </a>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Band>

        <Band id="cs-tradeoffs" heading="What that costs">
          <PointList items={study.tradeoffs} />
        </Band>

        <Band id="cs-shipping" heading="Tested and shipped">
          <Prose paragraphs={study.shipping} />

          <h3 className="mt-10 mb-2 text-[color:var(--muted)]">Built and shipped with</h3>
          <dl className="border-t border-[color:var(--rule)]">
            {project.toolGroups.map((group) => (
              <div key={group.label} className="grid grid-cols-[5.5rem_1fr] gap-3 py-3 border-b border-[color:var(--rule)]">
                <dt className="text-[0.9375rem] text-[color:var(--muted)]">{group.label}</dt>
                <dd className="text-[0.9875rem]">{group.tools.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Band>

        {/* Where to go next */}
        <div className="pt-10 border-t border-[color:var(--rule)] flex flex-wrap items-center gap-3">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="group btn btn-primary">
              Open {project.name}
              <ArrowUpRight className="h-4 w-4 inline-shift" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <Github className="h-4 w-4" aria-hidden="true" />
            Source
            <span className="sr-only">for {project.name} on GitHub (opens in a new tab)</span>
          </a>
          <Link href="/projects" className="btn btn-ghost sm:ml-auto">
            See my other projects
          </Link>
        </div>
      </div>
    </article>
  );
}
