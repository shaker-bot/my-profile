"use client";

import { certifications, education, prettyPeriod } from "@/lib/profile";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-20 md:py-28 scroll-mt-20"
      style={{ background: "var(--surface)" }}
    >
      <div className="wrap">
        <Reveal>
          <h2 id="education-heading" className="type-display text-[clamp(2.5rem,5.5vw,4.75rem)]">
            Education
          </h2>
        </Reveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.07}>
              <p className="text-[0.98rem] text-[color:var(--muted)]">
                {prettyPeriod(e.date)} · {e.location}
              </p>
              <h3 className="mt-2 type-title text-[clamp(1.75rem,2.8vw,2.4rem)]">{e.degree}</h3>
              <p className="mt-1 text-[1.1rem]">{e.institution}</p>
              <div className="mt-6 max-w-sm">
                <p className="text-[0.98rem] text-[color:var(--muted)] tabular-nums">
                  GPA <span className="text-[color:var(--foreground)] font-medium">{e.gpa}</span> of 4.00
                </p>
                <div aria-hidden="true" className="mt-2 h-[3px] rounded-full bg-[color:var(--rule)]">
                  <div
                    className="h-full rounded-full bg-[color:var(--accent)]"
                    style={{ width: `${(parseFloat(e.gpa) / 4) * 100}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-12 gap-x-8 gap-y-6">
          <Reveal className="col-span-12 md:col-span-4">
            <h3 id="certifications-heading" className="type-title text-[clamp(1.75rem,2.8vw,2.4rem)]">
              Certifications
            </h3>
          </Reveal>
          <ul className="col-span-12 md:col-span-8" aria-labelledby="certifications-heading">
            {certifications.map((c, i) => (
              <Reveal
                as="li"
                key={c.name}
                delay={i * 0.07}
                className="flex items-baseline justify-between gap-6 py-5 border-t border-[color:var(--rule)] last:border-b"
              >
                <span className="text-[1.2rem]">{c.name}</span>
                <span className="text-[color:var(--muted)] whitespace-nowrap">Amazon Web Services</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
