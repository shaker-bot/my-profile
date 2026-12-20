import Reveal from "./Reveal";
import { skillCategories } from "@/lib/content";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="page-x py-[clamp(4rem,9vw,9rem)] scroll-mt-16 bg-[color:var(--surface)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--space)] gap-y-10">
        <h2
          id="skills-heading"
          tabIndex={-1}
          className="lg:col-span-4 text-[clamp(2.25rem,4.6vw,4.75rem)] tracking-[-0.025em] outline-none"
        >
          What I work with
        </h2>
        <dl className="lg:col-span-8">
          {skillCategories.map((c) => (
            <Reveal key={c.title} className="grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-x-8 gap-y-1 py-5 border-t border-[color:var(--rule)] first:border-t-0 first:pt-0">
              <dt className="text-[color:var(--muted)] pt-[0.35em]">{c.title}</dt>
              <dd className="display text-[clamp(1.5rem,2.4vw,2.25rem)] tracking-[-0.015em] font-[520]">
                {c.skills.join(", ")}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
