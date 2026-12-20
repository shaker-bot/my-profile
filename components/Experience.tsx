import Reveal from "./Reveal";
import { calcTenure, experiences, formatPeriod } from "@/lib/content";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="page-x py-[clamp(4rem,9vw,9rem)] scroll-mt-16">
      <h2
        id="experience-heading"
        tabIndex={-1}
        className="text-[clamp(2.25rem,4.6vw,4.75rem)] tracking-[-0.025em] outline-none"
      >
        Where I&apos;ve worked
      </h2>

      <ol className="mt-[clamp(2.5rem,5vw,5rem)]">
        {experiences.map((exp) => {
          const current = exp.period.endsWith("Present");
          const tenure = calcTenure(exp.period);
          return (
            <Reveal
              as="li"
              key={exp.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--space)] gap-y-5 py-10 sm:py-14 border-t border-[color:var(--rule)] scroll-mt-20"
            >
              <div id={exp.id} className="lg:col-span-4 scroll-mt-24">
                <h3 className="text-[clamp(1.75rem,2.6vw,2.6rem)] tracking-[-0.02em]">{exp.company}</h3>
                <p className="mt-2 text-[color:var(--muted)] tabular">
                  {formatPeriod(exp.period)}
                  {tenure && <span> · {tenure}</span>}
                </p>
                <p className="text-[color:var(--muted)]">{exp.location}</p>
              </div>
              <div className="lg:col-span-8 max-w-[68ch]">
                <p className="text-[1.25rem] font-[560]">
                  {exp.role}, {exp.team}
                  {current && <span className="ml-3 font-normal text-[color:var(--accent)]">Current role</span>}
                </p>
                <ul className="mt-5 space-y-3">
                  {exp.achievements.map((a) => (
                    <li key={a} className="pl-5 relative before:content-[''] before:absolute before:left-0 before:top-[0.72em] before:h-px before:w-2.5 before:bg-[color:var(--muted)]">
                      {a}
                    </li>
                  ))}
                </ul>
                {exp.technologies.length > 0 && (
                  <p className="mt-6 text-[0.95rem] text-[color:var(--muted)]">
                    <span className="sr-only">Technologies used: </span>
                    {exp.technologies.join(", ")}
                  </p>
                )}
              </div>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
