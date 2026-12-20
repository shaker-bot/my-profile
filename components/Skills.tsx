"use client";

import { skillGroups } from "@/lib/profile";
import Reveal from "./Reveal";

/* An index: each group's name close to its tools, in one reading column. */
export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-20 md:py-28 scroll-mt-20">
      <div className="wrap grid grid-cols-12 gap-x-8 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <Reveal>
            <h2 id="skills-heading" className="type-display text-[clamp(2.5rem,5.5vw,4.75rem)]">
              Skills &amp; tools
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <p className="mt-6 text-[1.1rem] text-[color:var(--muted)] max-w-[30ch] text-pretty">
              The languages, platforms and tools I keep within arm&apos;s reach.
            </p>
          </Reveal>
        </div>

        <dl className="col-span-12 lg:col-span-8">
          {skillGroups.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 0.07}
              className="grid grid-cols-12 gap-x-6 gap-y-2 py-6 border-t border-[color:var(--rule)] last:border-b"
            >
              <dt className="col-span-12 sm:col-span-4 type-title text-[1.5rem]">{g.title}</dt>
              <dd className="col-span-12 sm:col-span-8">
                <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[1.15rem]">
                  {g.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
