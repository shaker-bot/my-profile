import { person } from "@/lib/content";

/* The close: one page-wide line, then the ways to reach me. */
export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="page-x pt-[clamp(5rem,11vw,11rem)] pb-10 scroll-mt-16">
      <h2
        id="contact-heading"
        tabIndex={-1}
        className="text-[clamp(3.25rem,12.5vw,13.5rem)] leading-[0.9] tracking-[-0.04em] outline-none"
      >
        Say hello.
      </h2>
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-x-[var(--space)] gap-y-6 items-baseline">
        <a
          href={`mailto:${person.email}`}
          className="lg:col-span-7 link display text-[clamp(1.35rem,3vw,2.75rem)] tracking-[-0.015em] break-all sm:break-normal"
        >
          {person.email}
        </a>
        <ul className="lg:col-span-5 flex flex-wrap gap-x-7 gap-y-2 text-[1.125rem] lg:justify-end">
          <li>
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="link">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={person.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="link">
              GitHub
            </a>
          </li>
          <li>
            <a href={person.resume} target="_blank" rel="noopener noreferrer" className="link">
              Résumé (PDF)
            </a>
          </li>
        </ul>
      </div>
      <p className="mt-[clamp(4rem,8vw,8rem)] flex flex-wrap justify-between gap-4 text-[0.9rem] text-[color:var(--muted)]">
        <span>
          © {year} {person.name}
        </span>
        <span>{person.base}</span>
      </p>
    </footer>
  );
}
