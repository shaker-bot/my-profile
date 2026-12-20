import Reveal from "./Reveal";
import { certifications, education, formatPeriod } from "@/lib/content";

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="page-x py-[clamp(4rem,9vw,9rem)] scroll-mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--space)] gap-y-10">
        <h2
          id="education-heading"
          tabIndex={-1}
          className="lg:col-span-4 text-[clamp(2.25rem,4.6vw,4.75rem)] tracking-[-0.025em] outline-none"
        >
          Education
        </h2>
        <div className="lg:col-span-8">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-[var(--space)] gap-y-10">
            {education.map((e) => (
              <Reveal as="li" key={e.degree}>
                <h3 className="text-[clamp(1.5rem,2.2vw,2.1rem)] tracking-[-0.015em]">{e.degree}</h3>
                <p className="mt-2">{e.institution}</p>
                <p className="text-[color:var(--muted)] tabular">
                  {formatPeriod(e.date)} · {e.location} · GPA {e.gpa}
                </p>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-16">
            <h3 id="certifications-heading" className="text-[1.35rem]">Certifications</h3>
            <ul className="mt-4 space-y-2" aria-labelledby="certifications-heading">
              {certifications.map((c) => (
                <li key={c.name} className="flex flex-wrap gap-x-3">
                  <span>
                    {c.issuer} {c.name}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
