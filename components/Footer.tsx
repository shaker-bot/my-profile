"use client";

import { person } from "@/lib/profile";
import Reveal from "./Reveal";

const channels = [
  { label: "LinkedIn", detail: "/in/mathewsabhishek", href: person.linkedin, ariaLabel: "LinkedIn profile" },
  { label: "GitHub", detail: "/shaker-bot", href: person.github, ariaLabel: "GitHub profile" },
  { label: "Résumé", detail: "PDF", href: person.resume, ariaLabel: "Résumé PDF" },
];

/* The close, on warm ink: one line, the email at display size, the rest beside it. */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      aria-labelledby="footer-heading"
      className="scroll-mt-20 pt-24 md:pt-32 pb-10"
      style={{ background: "var(--ink-block)", color: "var(--ink-block-fg)" }}
    >
      <div className="wrap">
        <Reveal>
          <h2
            id="footer-heading"
            className="type-display text-[clamp(2.75rem,7vw,6.5rem)] max-w-[14ch] text-balance"
          >
            Let&apos;s build something that holds up.
          </h2>
        </Reveal>

        <div className="mt-14 md:mt-20 grid grid-cols-12 gap-x-8 gap-y-10 items-end">
          <Reveal className="col-span-12 lg:col-span-7" delay={0.06}>
            <p className="text-[1.1rem] max-w-[40ch]" style={{ color: "var(--ink-block-muted)" }}>
              Drop a line if you&apos;re shipping something interesting, breaking something in
              production, or want to talk about the future of developer tooling.
            </p>
            <a
              href={`mailto:${person.email}`}
              aria-label="Send email"
              className="link mt-6 inline-block type-title text-[clamp(1.5rem,3.4vw,2.75rem)] break-all"
              style={{ color: "var(--ink-block-fg)" }}
            >
              {person.email}
            </a>
          </Reveal>

          <ul className="col-span-12 lg:col-span-5 text-[1.1rem]">
            {channels.map((c) => (
              <li key={c.label} className="border-t" style={{ borderColor: "color-mix(in oklab, var(--ink-block-fg) 16%, transparent)" }}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={c.ariaLabel}
                  className="group flex items-baseline justify-between gap-6 py-4 min-h-[44px] transition-colors"
                >
                  <span className="font-medium group-hover:text-[color:var(--ink-block-accent)] transition-colors">
                    {c.label}
                  </span>
                  <span style={{ color: "var(--ink-block-muted)" }}>
                    {c.detail} <span className="nudge" aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="mt-20 pt-6 flex flex-col sm:flex-row justify-between gap-2 text-[0.92rem]"
          style={{
            color: "var(--ink-block-muted)",
            borderTop: "1px solid color-mix(in oklab, var(--ink-block-fg) 16%, transparent)",
          }}
        >
          <p>© {year} {person.name}. All rights reserved.</p>
          <p>Set in Anybody, Public Sans and IBM Plex Mono.</p>
        </div>
      </div>
    </footer>
  );
}
